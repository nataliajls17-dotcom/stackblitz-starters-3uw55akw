type StatCardProps = {
  value: string;
  label: string;
  description?: string;
};

export default function StatCard({ value, label, description }: StatCardProps) {
  return (
    <div className="ui-stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
      {description && <p>{description}</p>}
    </div>
  );
}