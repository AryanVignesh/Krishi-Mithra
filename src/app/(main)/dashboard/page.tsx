import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CloudSun,
  ListChecks,
  Sprout,
  Thermometer,
  TriangleAlert,
  Wind,
} from "lucide-react";
import Link from "next/link";
import { ActivitySummary } from "@/components/dashboard/activity-summary";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Welcome back, Farmer!</CardTitle>
          <CardDescription>
            Here's a quick overview of your farm today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Your digital companion for smart farming. Let's make this season a
            great one.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CloudSun className="h-6 w-6 text-accent" />
            <span>Today's Weather</span>
          </CardTitle>
          <CardDescription>Kochi, Kerala</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Thermometer className="h-5 w-5 text-muted-foreground" />
              <span>Temperature</span>
            </div>
            <span className="font-semibold">29°C</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Wind className="h-5 w-5 text-muted-foreground" />
              <span>Wind</span>
            </div>
            <span className="font-semibold">12 km/h</span>
          </div>
          <p className="text-sm text-muted-foreground pt-2">
            Partly cloudy with a chance of afternoon showers.
          </p>
        </CardContent>
      </Card>

      <ActivitySummary />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TriangleAlert className="h-6 w-6 text-destructive" />
            <span>Alerts & Reminders</span>
          </CardTitle>
          <CardDescription>
            Important updates for your crops and farm.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-4 p-3 bg-primary/5 rounded-lg">
            <div className="pt-1">
              <TriangleAlert className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="font-semibold">Pest Alert</p>
              <p className="text-sm text-muted-foreground">
                Gall midge outbreak reported in nearby areas. Inspect your paddy
                crop.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-3 bg-primary/5 rounded-lg">
            <div className="pt-1">
              <ListChecks className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold">Scheme Deadline</p>
              <p className="text-sm text-muted-foreground">
                PM-KISAN application deadline is in 3 days. Ensure your profile is
                up-to-date.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sprout className="h-6 w-6 text-primary" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>What would you like to do?</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <Button asChild variant="outline" size="lg">
            <Link href="/activities">Log Activity</Link>
          </Button>
          <Button asChild size="lg">
            <Link href="/advisory">Get Advice</Link>
          </Button>
          <Button asChild variant="secondary" className="col-span-2">
            <Link href="/profile">Update Farm Profile</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
