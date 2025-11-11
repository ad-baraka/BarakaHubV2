import { StatusBadge } from '../status-badge';

export default function StatusBadgeExample() {
  return (
    <div className="flex gap-4 p-8">
      <StatusBadge status="pending" />
      <StatusBadge status="sent" />
      <StatusBadge status="signed" />
      <StatusBadge status="failed" />
    </div>
  );
}
