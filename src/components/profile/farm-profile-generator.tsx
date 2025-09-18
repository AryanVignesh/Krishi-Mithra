"use client";

import { useState } from "react";
import { useFlow } from "@genkit-ai/next/client";
import {
  generateInitialFarmProfile,
  type GenerateInitialFarmProfileOutput,
} from "@/ai/flows/generate-initial-farm-profile";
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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function FarmProfileGenerator() {
  const { toast } = useToast();
  const [description, setDescription] = useState("");
  const [profile, setProfile] = useState<GenerateInitialFarmProfileOutput | null>(null);

  const { run, running } = useFlow(generateInitialFarmProfile, {
    onSuccess: (result) => {
      setProfile(result);
      toast({
        title: "Profile Generated",
        description: "We've created a draft profile for you. Please review and save.",
      });
    },
    onError: (err) => {
      console.error(err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate profile. Please try again.",
      });
    },
  });

  const handleSubmit = () => {
    if (!description.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please describe your farm to generate a profile.",
      });
      return;
    }
    setProfile(null);
    run({ farmDescriptionMalayalam: description });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <span>AI Profile Assistant</span>
        </CardTitle>
        <CardDescription>
          Describe your farm in Malayalam, and we'll fill out your profile for you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="ഉദാഹരണം: എൻ്റെ സ്ഥലം ആലപ്പുഴയിലാണ്, 5 ഏക്കർ നെൽകൃഷിയുണ്ട്. ചുവന്ന മണ്ണാണ്, ജലസേചനത്തിനായി കനാൽ ഉപയോഗിക്കുന്നു."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          disabled={running}
        />
        <Button onClick={handleSubmit} disabled={running} className="w-full">
          {running && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {running ? "Generating..." : "Generate Profile"}
        </Button>
        {(running || profile) && (
          <div className="space-y-4 pt-4 border-t">
            <h3 className="font-semibold">Generated Profile Draft:</h3>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input
                value={running && !profile ? "" : profile?.location || ""}
                placeholder={running ? "Analyzing..." : "Location"}
                readOnly
                className="bg-muted"
              />
            </div>
            <div className="space-y-2">
              <Label>Land Size</Label>
              <Input
                value={running && !profile ? "" : profile?.landSize || ""}
                placeholder={running ? "Analyzing..." : "Land Size"}
                readOnly
                className="bg-muted"
              />
            </div>
             <div className="space-y-2">
              <Label>Primary Crop</Label>
              <Input
                value={running && !profile ? "" : profile?.crop || ""}
                placeholder={running ? "Analyzing..." : "Primary Crop"}
                readOnly
                className="bg-muted"
              />
            </div>
             <div className="space-y-2">
              <Label>Soil Type</Label>
              <Input
                value={running && !profile ? "" : profile?.soilType || ""}
                placeholder={running ? "Analyzing..." : "Soil Type"}
                readOnly
                className="bg-muted"
              />
            </div>
             <div className="space-y-2">
              <Label>Irrigation Method</Label>
              <Input
                value={running && !profile ? "" : profile?.irrigationMethod || ""}
                placeholder={running ? "Analyzing..." : "Irrigation Method"}
                readOnly
                className="bg-muted"
              />
            </div>
            <Button className="w-full">Save Profile</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
