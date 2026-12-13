type StatusMarkProps = {
  cue: string;
  label: string;
};

export function StatusMark({ cue, label }: StatusMarkProps) {
  return (
    <span className="mark" role="status">
      <span className="cue">[{cue}]</span>
      <span>{label}</span>
    </span>
  );
}
