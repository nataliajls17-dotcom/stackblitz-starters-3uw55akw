type ProgressBarProps = {
  label: string;
  progress: number;
};

export default function ProgressBar({ label, progress }: ProgressBarProps) {
  return (
    <div className="ui-progress-item">
      <div className="ui-progress-info">
        <span>{label}</span>
        <strong>{progress}%</strong>
      </div>

      <div className="ui-progress-track">
        <div style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}