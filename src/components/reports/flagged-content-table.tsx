'use client';
import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Check, MoreHorizontal, Trash2 } from 'lucide-react';
import { reports as initialReports } from '@/lib/data';
import type { Report } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '../ui/badge';

export default function FlaggedContentTable() {
  const [reports, setReports] = useState<Report[]>(initialReports);

  const handleResolve = (reportId: string) => {
    setReports(reports.filter(r => r.id !== reportId));
  };
  
  const handleDeleteUser = (reportId: string) => {
    // In a real app, this would also delete the user from the main user list.
    console.log(`Deleting user associated with report ${reportId}`);
    setReports(reports.filter(r => r.id !== reportId));
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Reporter</TableHead>
          <TableHead>Reported User</TableHead>
          <TableHead className="hidden md:table-cell">Reason</TableHead>
          <TableHead className="hidden sm:table-cell">Date</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reports.map((report) => {
          const reporterAvatar = PlaceHolderImages.find(p => p.id === report.reporterAvatarId);
          const reportedUserAvatar = PlaceHolderImages.find(p => p.id === report.reportedUserAvatarId);

          return (
            <TableRow key={report.id} className="hover:bg-accent/50">
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    {reporterAvatar && <AvatarImage src={reporterAvatar.imageUrl} alt={report.reporter} data-ai-hint={reporterAvatar.imageHint} />}
                    <AvatarFallback>{report.reporter.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{report.reporter}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    {reportedUserAvatar && <AvatarImage src={reportedUserAvatar.imageUrl} alt={report.reportedUser} data-ai-hint={reportedUserAvatar.imageHint} />}
                    <AvatarFallback>{report.reportedUser.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{report.reportedUser}</span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <Badge variant="outline">{report.reason}</Badge>
              </TableCell>
              <TableCell className="hidden sm:table-cell text-muted-foreground">{report.date}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => handleResolve(report.id)}>
                      <Check className="mr-2 h-4 w-4 text-green-600" />
                      Resolve
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => handleDeleteUser(report.id)}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete User
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
