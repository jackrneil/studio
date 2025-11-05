import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, FileImage, Flag, Lock } from 'lucide-react';

const metrics = [
  {
    title: 'Total Users',
    value: '3,254',
    icon: Users,
    color: 'text-primary',
  },
  {
    title: 'Active Posts',
    value: '1,214',
    icon: FileImage,
    color: 'text-green-600',
  },
  {
    title: 'Flagged Posts',
    value: '142',
    icon: Flag,
    color: 'text-yellow-600',
  },
  {
    title: 'Blocked Users',
    value: '36',
    icon: Lock,
    color: 'text-destructive',
  },
];

export default function MetricsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            <metric.icon className={`h-5 w-5 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
