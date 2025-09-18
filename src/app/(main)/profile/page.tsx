import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { FarmProfileGenerator } from "@/components/profile/farm-profile-generator";

export default function ProfilePage() {
  // This would typically come from a database
  const farmProfile = {
    location: "Kuttanad, Alappuzha",
    landSize: "5 Acres",
    crop: "Paddy (Rice)",
    soilType: "Alluvial Soil",
    irrigationMethod: "Canal Irrigation",
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Farm Profile</CardTitle>
            <CardDescription>
              This information helps us provide personalized advice. Keep it
              updated.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={farmProfile.location} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="land-size">Land Size</Label>
              <Input id="land-size" value={farmProfile.landSize} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="crop">Primary Crop</Label>
              <Input id="crop" value={farmProfile.crop} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="soil-type">Soil Type</Label>
              <Input id="soil-type" value={farmProfile.soilType} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="irrigation">Irrigation Method</Label>
              <Input
                id="irrigation"
                value={farmProfile.irrigationMethod}
                readOnly
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <FarmProfileGenerator />
      </div>
    </div>
  );
}
