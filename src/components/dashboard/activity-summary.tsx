"use client";

import { useState, useTransition } from "react";
import { summarizeActivityLogs, SummarizeActivityLogsInput } from "@/ai/flows/summarize-activity-logs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Bot, Loader2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

async function runSummary(input: SummarizeActivityLogsInput) {
    const { summary } = await summarizeActivityLogs(input);
    return { summary };
}

export function ActivitySummary() {
  const { toast } = useToast();
  const [logs, setLogs] = useState("");
  const [summary, setSummary] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    if (!logs.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please enter some activity logs to summarize.",
      });
      return;
    }
    setSummary("");

    startTransition(async () => {
        try {
            const result = await runSummary({ activityLogs: logs });
            setSummary(result.summary);
            toast({
                title: "Summary Generated",
                description: "Your activity log summary is ready.",
            });
        } catch (err) {
            console.error(err);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate summary. Please try again.",
            });
        }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <span>AI Activity Summary</span>
        </CardTitle>
        <CardDescription>
          Enter your recent activities and get a quick summary from our AI.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="e.g., 'ഇന്ന് രാവിലെ നെല്ലിന് വെള്ളം കൊടുത്തു, വൈകുന്നേരം കളകൾ പറിച്ചു.' (Today morning, I irrigated the paddy. In the evening, I removed weeds.)"
          value={logs}
          onChange={(e) => setLogs(e.target.value)}
          rows={4}
          disabled={isPending}
        />
        <Button onClick={handleSubmit} disabled={isPending} className="w-full">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isPending ? "Generating..." : "Generate Summary"}
        </Button>
        {(isPending || summary) && <Separator />}
        {isPending && !summary && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Generating summary...
            </p>
            <div className="w-full h-16 bg-muted animate-pulse rounded-md" />
          </div>
        )}
        {summary && (
          <div className="space-y-2">
            <h3 className="font-semibold">Summary:</h3>
            <p className="text-sm p-3 bg-primary/5 rounded-md border border-primary/20">
              {summary}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
