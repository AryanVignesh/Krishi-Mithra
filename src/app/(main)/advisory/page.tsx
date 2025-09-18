import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb, BookUser, Thermometer, Droplets } from "lucide-react";
import { AdvisoryTranslator } from "@/components/advisory/advisory-translator";

const advisories = [
  {
    icon: Thermometer,
    title: "Heat Stress Warning",
    content: "High temperatures are expected for the next 3 days. Ensure your paddy fields have adequate water to prevent heat stress. Consider light irrigation during the evening.",
  },
  {
    icon: Droplets,
    title: "Irrigation Schedule",
    content: "Based on your last irrigation log and current weather, the next recommended irrigation for Plot A is in 2 days. Monitor soil moisture levels.",
  },
  {
    icon: BookUser,
    title: "Nutrient Management",
    content: "Your crop is in the tillering stage. A split application of Nitrogen is recommended this week to promote healthy growth.",
  },
];

export default function AdvisoryPage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <AdvisoryTranslator />
        <Card>
          <CardHeader>
            <CardTitle>What is a Crop Advisory?</CardTitle>
            <CardDescription>
              Crop advisories are expert recommendations on managing your crops,
              based on weather, crop stage, and soil conditions. We translate them
              into Malayalam for your convenience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              Our AI analyzes data from agricultural universities and weather
              stations to provide timely advice. By logging your activities,
              you help us make these advisories even more personal and
              accurate for your specific farm.
            </p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Your Personalized Recommendations
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {advisories.map((advisory, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <advisory.icon className="h-6 w-6 text-primary" />
                  <span>{advisory.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {advisory.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
