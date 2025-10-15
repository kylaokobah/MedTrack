'use client';

import { useState } from 'react';
import PageHeader from '@/components/shared/page-header';
import AlertsTable from '@/components/alerts/alerts-table';
import { alerts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Bot } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { summarizeAlertsForDigest } from '@/ai/flows/summarize-alerts-for-digest';
import { useToast } from '@/hooks/use-toast';
import type { Alert } from '@/lib/types';

export default function AlertsPage() {
  const [isDigestOpen, setIsDigestOpen] = useState(false);
  const [digestSummary, setDigestSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetDigest = async () => {
    setIsLoading(true);
    setIsDigestOpen(true);
    try {
      const openAlerts: Pick<Alert, 'id' | 'message' | 'createdAt'>[] = alerts
        .filter(a => a.status === 'Open')
        .map(({ id, message, createdAt }) => ({ id, message, createdAt }));

      if (openAlerts.length === 0) {
        setDigestSummary('There are no open alerts to summarize.');
        return;
      }
      
      const result = await summarizeAlertsForDigest({ alerts: openAlerts });
      setDigestSummary(result.summary);
    } catch (error) {
      console.error('Error getting daily digest:', error);
      setDigestSummary('Sorry, there was an error generating the digest.');
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate the daily digest.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="Alerts">
        <Button
          size="sm"
          variant="outline"
          className="h-8 gap-1"
          onClick={handleGetDigest}
          disabled={isLoading}
        >
          <Bot className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            {isLoading ? 'Generating...' : 'Get Daily Digest'}
          </span>
        </Button>
      </PageHeader>
      <AlertsTable alerts={alerts} />
      <Dialog open={isDigestOpen} onOpenChange={setIsDigestOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Daily Alerts Digest</DialogTitle>
            <DialogDescription>
              An AI-powered summary of your active alerts.
            </DialogDescription>
          </DialogHeader>
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Bot className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-sm text-foreground">
              {digestSummary}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDigestOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
