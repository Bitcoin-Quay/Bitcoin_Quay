import { expect, test, type Browser, type Page } from "@playwright/test";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

test.describe.configure({ mode: "serial" });

const LAB_DIR = process.env.QUAY_LAB_DIR ?? "/tmp/quay-console-e2e";
const REPO = path.join(__dirname, "../../..");

function secrets(): { maker: string; checker: string; viewer: string } {
  const text = fs.readFileSync(path.join(LAB_DIR, "lab-secrets.txt"), "utf8");
  const map: Record<string, string> = {};
  for (const line of text.split("\n")) {
    const match = /^(MAKER|CHECKER|VIEWER)_SECRET=(.+)$/.exec(line.trim());
    if (match) {
      map[match[1].toLowerCase()] = match[2];
    }
  }
  return {
    maker: map.maker,
    checker: map.checker,
    viewer: map.viewer,
  };
}

async function signIn(page: Page, role: "maker" | "checker" | "viewer"): Promise<void> {
  const secret = secrets()[role];
  await page.goto("/sign-in");
  await page.getByLabel("Lab role").selectOption(role);
  await page.getByLabel("Lab secret").fill(secret);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("LAB · Governance only")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
}

test("maker_checker_observer_lab", async ({ browser }) => {
  const maker = await browser.newContext();
  const checker = await browser.newContext();
  const viewer = await browser.newContext();
  const makerPage = await maker.newPage();
  const checkerPage = await checker.newPage();
  const viewerPage = await viewer.newPage();

  await signIn(makerPage, "maker");
  await makerPage.getByRole("link", { name: "Add-ons" }).click();
  await expect(
    makerPage.getByText("No core connection or data transfer in this lab"),
  ).toBeVisible();
  await expect(
    makerPage.getByRole("heading", { name: "Read-only core reporting" }),
  ).toBeVisible();
  await expect(
    makerPage.getByText("Planned scope: Aggregate totals only"),
  ).toBeVisible();
  await expect(makerPage.getByRole("button", { name: "Install" })).toHaveCount(0);
  await makerPage.getByLabel("Credit union review reference").fill("LAB-0042");
  await makerPage.getByRole("button", { name: "Request approval" }).click();
  await expect(makerPage.getByText("Pending · Not connected")).toBeVisible();

  await signIn(checkerPage, "checker");
  await checkerPage.getByRole("link", { name: "Approvals" }).click();
  await checkerPage.getByRole("link", { name: "LAB-0042 · core-query" }).click();
  await expect(checkerPage).toHaveURL(/\/approvals\/int-/);
  await expect(
    checkerPage.getByRole("heading", { name: "Review LAB-0042" }),
  ).toBeVisible();
  await expect(checkerPage.getByText("Connector: core-query")).toBeVisible();

  const checkerTwo = await browser.newContext({
    storageState: await checker.storageState(),
  });
  const checkerTwoPage = await checkerTwo.newPage();
  await checkerTwoPage.goto(checkerPage.url());
  await expect(checkerTwoPage.getByRole("button", { name: "Approve" })).toBeVisible();

  await checkerPage.getByRole("button", { name: "Approve" }).click();
  await expect(checkerPage.getByText("Approved · Not connected")).toBeVisible();

  await checkerTwoPage.getByRole("button", { name: "Deny" }).click();
  await expect(checkerTwoPage.getByText(/already has a decision|Reloading/i)).toBeVisible();
  await expect(checkerTwoPage.getByText("Approved · Not connected")).toBeVisible();

  await signIn(viewerPage, "viewer");
  await viewerPage.getByRole("link", { name: "Add-ons" }).click();
  await expect(viewerPage.getByRole("button", { name: "Request approval" })).toHaveCount(
    0,
  );
  await viewerPage.getByRole("link", { name: "Approvals" }).click();
  await viewerPage.getByRole("link", { name: /LAB-0042/ }).first().click();
  await expect(viewerPage).toHaveURL(/\/approvals\/int-/);
  await expect(viewerPage.getByRole("button", { name: "Approve" })).toHaveCount(0);
  await expect(viewerPage.getByRole("button", { name: "Deny" })).toHaveCount(0);
  await viewerPage.getByRole("link", { name: "Evidence" }).click();
  await expect(
    viewerPage.getByRole("button", { name: /Download evidence bundle/ }),
  ).toHaveCount(0);
  await expect(viewerPage.getByText("lab-maker")).toBeVisible();
  await expect(viewerPage.getByText("lab-checker")).toBeVisible();

  await makerPage.setViewportSize({ width: 360, height: 740 });
  await makerPage.getByRole("link", { name: "Add-ons" }).click();
  await expect(makerPage.getByRole("button", { name: "Request approval" })).toBeVisible();

  await makerPage.getByRole("button", { name: "Sign out" }).click();
  await expect(makerPage.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await makerPage.goto("/approvals");
  await expect(makerPage.getByRole("heading", { name: "Sign in" })).toBeVisible();

  await makerPage.goto("/sign-in");
  await makerPage.keyboard.press("Tab");
  await makerPage.keyboard.press("Tab");
  await expect(makerPage.getByLabel("Lab role")).toBeFocused();
  await makerPage.keyboard.press("Tab");
  await expect(makerPage.getByLabel("Lab secret")).toBeFocused();

  await maker.close();
  await checker.close();
  await checkerTwo.close();
  await viewer.close();
});

test("clean_start_restart_verify", async ({ browser }: { browser: Browser }) => {
  const maker = await browser.newContext();
  const checker = await browser.newContext();
  const makerPage = await maker.newPage();
  const checkerPage = await checker.newPage();

  await signIn(makerPage, "maker");
  await makerPage.goto("/setup");
  await expect(
    makerPage.getByText(
      "This loopback lab is governance-only. It does not connect mint doors or member pay.",
    ),
  ).toBeVisible();
  await makerPage.getByRole("link", { name: "Run a sample approval" }).click();
  await expect(makerPage).toHaveURL(/add-ons/);
  await makerPage.getByLabel("Credit union review reference").fill("LAB-0043");
  await makerPage.getByRole("button", { name: "Request approval" }).click();
  await expect(makerPage.getByText("LAB-0043")).toBeVisible();

  await signIn(checkerPage, "checker");
  await checkerPage.goto("/approvals");
  await checkerPage.getByRole("link", { name: "LAB-0043 · core-query" }).click();
  await expect(checkerPage).toHaveURL(/\/approvals\/int-/);
  await expect(
    checkerPage.getByRole("heading", { name: "Review LAB-0043" }),
  ).toBeVisible();
  await checkerPage.getByRole("button", { name: "Deny" }).click();
  await expect(checkerPage.getByText("Denied · Not connected")).toBeVisible();

  await checkerPage.reload();
  await expect(checkerPage.getByText("Denied · Not connected")).toBeVisible();

  await checkerPage.goto("/evidence");
  await expect(
    checkerPage.getByText("intent.approved · LAB-0042"),
  ).toBeVisible();
  const downloadPromise = checkerPage.waitForEvent("download");
  const bundleResponse = checkerPage.waitForResponse((res) =>
    res.url().includes("/bundle"),
  );
  await checkerPage
    .getByRole("button", { name: "Download evidence bundle for LAB-0042" })
    .click();
  const bundle = await bundleResponse;
  expect(
    bundle.ok(),
    `bundle HTTP ${bundle.status()} ${await bundle.text()}`,
  ).toBeTruthy();
  const download = await downloadPromise;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "quay-bundle-"));
  const zipPath = path.join(tmp, "quay-lab-evidence-LAB-0042.zip");
  await download.saveAs(zipPath);
  execFileSync("unzip", ["-o", zipPath, "-d", tmp]);
  expect(fs.existsSync(path.join(tmp, "ledger.json"))).toBeTruthy();
  expect(fs.existsSync(path.join(tmp, "verify-report.json"))).toBeTruthy();
  expect(fs.existsSync(path.join(tmp, "receipt.md"))).toBeTruthy();
  expect(fs.existsSync(path.join(tmp, "README.md"))).toBeTruthy();
  const verify = execFileSync(
    "cargo",
    [
      "run",
      "--manifest-path",
      path.join(REPO, "quay/Cargo.toml"),
      "--locked",
      "--bin",
      "quay",
      "--",
      "verify",
      "--ledger",
      path.join(tmp, "ledger.json"),
    ],
    { encoding: "utf8" },
  );
  expect(verify).toMatch(/credit-union/);

  const logs = [makerPage, checkerPage].flatMap((page) => page.url());
  expect(JSON.stringify(logs)).not.toMatch(/MAKER_SECRET|CHECKER_SECRET|member/i);

  await maker.close();
  await checker.close();
});
