"use client";

import { useState, useTransition } from "react";
import {
  generateInitialFarmProfile,
  type GenerateInitialFarmProfileInput,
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

async function runGenerateProfile(input: GenerateInitialFarmProfileInput) {
    const result = await generateInitialFarmProfile(input);
    return result;
}

export function FarmProfileGenerator() {
  const { toast } = useToast();
  const [description, setDescription] = useState("");
  const [profile, setProfile] = useState<GenerateInitialFarmProfileOutput | null>(null);
  const [isPending, startTransition] = useTransition();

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
    startTransition(async () => {
        try {
            const result = await runGenerateProfile({ farmDescriptionMalayalam: description });
            setProfile(result);
            toast({
                title: "Profile Generated",
                description: "We've created a draft profile for you. Please review and save.",
            });
        } catch (err) {
            console.error(err);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate profile. Please try again.",
            });
        }
    });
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
          disabled={isPending}
        />
        <Button onClick={handleSubmit} disabled={isPending} className="w-full">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isPending ? "Generating..." : "Generate Profile"}
        </Button>
        {(isPending || profile) && (
          <div className="space-y-4 pt-4 border-t">
            <h3 className="font-semibold">Generated Profile Draft:</h3>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input
                value={isPending && !profile ? "" : profile?.location || ""}
                placeholder={isPending ? "Analyzing..." : "Location"}
                readOnly
                className="bg-muted"
              />
            </div>
            <div className="space-y-2">
              <Label>Land Size</Label>
              <Input
                value={isPending && !profile ? "" : profile?.landSize || ""}
                placeholder={isPending ? "Analyzing..." : "Land Size"}
                readOnly
                className="bg-muted"
              />
            </div>
             <div className="space-y-2">
              <Label>Primary Crop</Label>
              <Input
                value={isPending && !profile ? "" : profile?.crop || ""}
                placeholder={isPending ? "Analyzing..." : "Primary Crop"}
                readOnly
                className="bg-muted"
              />
            </div>
             <div className="space-y-2">
              <Label>Soil Type</Label>
              <Input
                value={isPending && !profile ? "" : profile?.soilType || ""}
                placeholder={isPending ? "Analyzing..." : "Soil Type"}
                readOnly
                className="bg-muted"
              />
            </div>
             <div className="space-y-2">
              <Label>Irrigation Method</Label>
              <Input
                value={isPending && !profile ? "" : profile?.irrigationMethod || ""}
                placeholder={isPending ? "Analyzing..." : "Irrigation Method"}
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
