"use client";

import { useState, useTransition } from "react";
import { translateCropAdvisory, TranslateCropAdvisoryInput } from "@/ai/flows/translate-crop-advisory";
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

async function runTranslate(input: TranslateCropAdvisoryInput) {
    const { malayalamAdvisory } = await translateCropAdvisory(input);
    return { malayalamAdvisory };
}

export function AdvisoryTranslator() {
  const { toast } = useToast();
  const [englishAdvisory, setEnglishAdvisory] = useState(sampleAdvisory);
  const [malayalamAdvisory, setMalayalamAdvisory] = useState("");
  const [isPending, startTransition] = useTransition();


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
    
    startTransition(async () => {
      const { malayalamAdvisory } = await runTranslate({ englishAdvisory });
      setMalayalamAdvisory(malayalamAdvisory);
    });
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
        <Button onClick={handleTranslate} disabled={isPending} className="w-full">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isPending ? "Translating..." : "Translate to Malayalam"}
        </Button>
        {(isPending || malayalamAdvisory) && (
          <div className="pt-4 border-t">
            <label className="text-sm font-medium">
              Translated Advisory (Malayalam)
            </label>
            <Textarea
              readOnly
              value={
                isPending && !malayalamAdvisory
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
