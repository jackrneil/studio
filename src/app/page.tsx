import MetricsGrid from '@/components/dashboard/metrics-grid';
import PostTable from '@/components/dashboard/post-table';
import UserTable from '@/components/dashboard/user-table';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <MetricsGrid />
      <UserTable />
      <PostTable />
    </div>
  );
}
