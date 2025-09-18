"use client";

import { useState } from "react";
import { useFlow } from "@genkit-ai/next/client";
import { translateCropAdvisory } from "@/ai/flows/translate-crop-advisory";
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
import { Languages, Loader2 } from "lucide-react";

const sampleAdvisory =
  "Light rainfall is expected in the next 48 hours. Postpone irrigation to conserve water. Monitor for fungal diseases due to increased humidity.";

export function AdvisoryTranslator() {
  const { toast } = useToast();
  const [englishAdvisory, setEnglishAdvisory] = useState(sampleAdvisory);
  const [malayalamAdvisory, setMalayalamAdvisory] = useState("");

  const { run, running } = useFlow(translateCropAdvisory, {
    onSuccess: (result) => {
      setMalayalamAdvisory(result.malayalamAdvisory);
      toast({
        title: "Translation Complete",
        description: "Advisory has been translated to Malayalam.",
      });
    },
    onError: (err) => {
      console.error(err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to translate advisory. Please try again.",
      });
    },
  });

  const handleTranslate = () => {
    if (!englishAdvisory.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please enter some text to translate.",
      });
      return;
    }
    setMalayalamAdvisory("");
    run({ englishAdvisory });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Languages className="h-6 w-6 text-primary" />
          <span>Advisory Translator</span>
        </CardTitle>
        <CardDescription>
          Translate agricultural advice from English to Malayalam.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium">English Advisory</label>
          <Textarea
            value={englishAdvisory}
            onChange={(e) => setEnglishAdvisory(e.target.value)}
            rows={4}
            className="mt-1"
          />
        </div>
        <Button onClick={handleTranslate} disabled={running} className="w-full">
          {running && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {running ? "Translating..." : "Translate to Malayalam"}
        </Button>
        {(running || malayalamAdvisory) && (
          <div className="pt-4 border-t">
            <label className="text-sm font-medium">
              Translated Advisory (Malayalam)
            </label>
            <Textarea
              readOnly
              value={
                running && !malayalamAdvisory
                  ? "വിവർത്തനം ചെയ്യുന്നു..."
                  : malayalamAdvisory
              }
              rows={4}
              className="mt-1 bg-muted font-sans"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
