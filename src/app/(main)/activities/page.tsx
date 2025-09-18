"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const initialActivityLogs = [
  {
    date: "2024-07-20",
    activity: "നെല്ലിന് വെള്ളം കൊടുത്തു (Irrigated the paddy).",
    notes: "Water level was low due to heat.",
  },
  {
    date: "2024-07-19",
    activity: "കളകൾ പറിച്ചു (Removed weeds).",
    notes: "Manual weeding done in plot B.",
  },
  {
    date: "2024-07-18",
    activity: "കീടനാശിനി തളിച്ചു (Sprayed pesticide).",
    notes: "Neem oil sprayed as a precaution.",
  },
  {
    date: "2024-07-15",
    activity: "വിത്ത് വിതച്ചു (Sowed seeds).",
    notes: "Uma variety seeds sown.",
  },
];

type ActivityLog = {
  date: string;
  activity: string;
  notes: string;
};

export default function ActivitiesPage() {
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(initialActivityLogs);
  const [newActivity, setNewActivity] = useState("");

  const handleSaveActivity = () => {
    if (!newActivity.trim()) return;

    const newLog: ActivityLog = {
      date: new Date().toISOString().split('T')[0],
      activity: newActivity,
      notes: "New entry",
    };

    setActivityLogs([newLog, ...activityLogs]);
    setNewActivity("");
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Log a New Activity</CardTitle>
          <CardDescription>
            Record your daily farm work here in simple Malayalam or English.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="activity-log">
              Describe Today's Activity
            </Label>
            <Textarea
              id="activity-log"
              placeholder="e.g., 'ഇന്ന് രാവിലെ വളം ഇട്ടു' (Applied fertilizer this morning)"
              rows={4}
              value={newActivity}
              onChange={(e) => setNewActivity(e.target.value)}
            />
          </div>
          <Button onClick={handleSaveActivity}>Save Activity</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Activity History</CardTitle>
          <CardDescription>
            A record of all your past farming activities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead>Activity</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activityLogs.map((log, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{log.date}</TableCell>
                  <TableCell>{log.activity}</TableCell>
                  <TableCell className="text-muted-foreground">{log.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
