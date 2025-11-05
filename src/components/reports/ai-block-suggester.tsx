'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getBlockingSuggestions } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Bot, Loader2, UserX } from 'lucide-react';
import { type SuggestUsersForBlockingOutput } from '@/ai/flows/suggest-users-for-blocking';

const formSchema = z.object({
  pastReports: z.string().min(10, 'Please provide more details on past reports.'),
  postHistory: z.string().min(10, 'Please provide more details on post history.'),
  overallActivityLevel: z.string().min(10, 'Please provide more details on activity levels.'),
  adminPreferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiBlockSuggester() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestUsersForBlockingOutput>([]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pastReports: 'User "user456" has been reported 5 times for spam. User "user123" has 3 reports for harassment.',
      postHistory: 'user456 frequently posts repetitive links. user123 has used aggressive language in multiple comments.',
      overallActivityLevel: 'user456 has a very high post frequency. user123 is moderately active.',
      adminPreferences: 'Prioritize blocking users with repeated spam reports.',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setSuggestions([]);
    const result = await getBlockingSuggestions(data);
    setIsLoading(false);

    if (result.success && result.suggestions) {
      setSuggestions(result.suggestions);
      toast({
        title: 'Suggestions generated',
        description: `Found ${result.suggestions.length} users to review.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error generating suggestions',
        description: result.error || 'An unknown error occurred.',
      });
    }
  };
  
  const dismissSuggestion = (userId: string) => {
    setSuggestions(currentSuggestions => currentSuggestions.filter(s => s.userId !== userId));
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="pastReports"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Past Reports Summary</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., User X has 5 reports for spam..." {...field} rows={4} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="postHistory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Post History Summary</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., User Y posts off-topic content..." {...field} rows={4} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="overallActivityLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Activity Level Summary</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., High frequency posting, low engagement..." {...field} rows={4} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="adminPreferences"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Admin Preferences</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., Prioritize blocking spammers..." {...field} />
                </FormControl>
                <FormDescription>
                  Optional: Add any specific rules or preferences.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            Get Suggestions
          </Button>
        </form>
      </Form>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Results</h3>
        {isLoading && (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}
        {!isLoading && suggestions.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <UserX className="h-10 w-10 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">AI suggestions will appear here.</p>
          </div>
        )}
        <div className="space-y-4">
          {suggestions.map((suggestion) => (
            <Card key={suggestion.userId} className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserX className="h-5 w-5 text-destructive" />
                  Block User: {suggestion.userId}
                </CardTitle>
                <CardDescription>{suggestion.reason}</CardDescription>
              </CardHeader>
              <CardFooter className="gap-2">
                <Button size="sm">Block User</Button>
                <Button size="sm" variant="ghost" onClick={() => dismissSuggestion(suggestion.userId)}>Dismiss</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
