interface StatsCardProps {
  title: string;
  value: number;
}

function StatsCard({
  title,
  value,
}: StatsCardProps) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

export default StatsCard;