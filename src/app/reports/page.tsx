import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FlaggedContentTable from '@/components/reports/flagged-content-table';
import AiBlockSuggester from '@/components/reports/ai-block-suggester';

export default function ReportsPage() {
  return (
    <Tabs defaultValue="flagged-content">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="flagged-content">Flagged Content</TabsTrigger>
        <TabsTrigger value="ai-suggestions">AI Suggestions</TabsTrigger>
      </TabsList>
      <TabsContent value="flagged-content">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Flagged Content</CardTitle>
            <CardDescription>
              View and resolve flagged users or posts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FlaggedContentTable />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="ai-suggestions">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>User Blocking Suggestions</CardTitle>
            <CardDescription>
              AI-powered tool to suggest users for blocking based on their
              behavior.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AiBlockSuggester />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
