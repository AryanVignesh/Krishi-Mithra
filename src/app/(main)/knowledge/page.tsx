import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    id: "paddy-cultivation",
    title: "Best Practices for Paddy Cultivation",
    description: "Learn about the System of Rice Intensification (SRI), water management, and nutrient application for higher yields.",
  },
  {
    id: "common-pests",
    title: "Identifying Common Pests in Kerala",
    description: "A visual guide to identifying and managing common pests like the brown planthopper, gall midge, and stem borer.",
  },
  {
    id: "govt-schemes",
    title: "Guide to Government Schemes",
    description: "An overview of central and state government schemes available for farmers, including PM-KISAN and crop insurance.",
  },
  {
    id: "soil-health",
    title: "Improving Soil Health",
    description: "Techniques for improving soil fertility and health, including composting, green manure, and soil testing.",
  },
];

export default function KnowledgePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
        <p className="text-muted-foreground mt-2">
          Your digital library for farming best practices, guides, and information.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => {
          const image = PlaceHolderImages.find((img) => img.id === article.id);
          return (
            <Card key={article.id} className="flex flex-col">
              {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription>{article.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter>
                <Button asChild variant="secondary" className="w-full">
                  <Link href="#">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
