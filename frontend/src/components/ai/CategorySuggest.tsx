import { Card, CardContent } from "@/components/ui/card";
import { CategorySuggestion } from "@/types";
import { Button } from "@/components/ui/button";
import { Check, Copy, Tag } from "lucide-react";
import { toast } from "sonner";

interface CategorySuggestProps {
  suggestions: CategorySuggestion[];
}

export default function CategorySuggest({ suggestions }: CategorySuggestProps) {
  const handleUse = (name: string) => {
    navigator.clipboard.writeText(name);
    toast.success(`Category "${name}" copied to clipboard`, {
      description: "You can now paste it into the transaction form."
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {suggestions.map((s, i) => (
        <Card key={i} className="relative overflow-hidden border-none shadow-sm group">
          <div 
            className="absolute left-0 top-0 bottom-0 w-1.5" 
            style={{ backgroundColor: s.color || '#5B8FA8' }}
          />
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted text-text-primary"
                style={{ color: s.color || '#2C5F8A' }}
              >
                <Tag className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-text-primary">{s.category_name}</h3>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-text-secondary">Confidence</span>
                <span className="text-primary">{(s.confidence * 100).toFixed(0)}% match</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-1000" 
                  style={{ width: `${s.confidence * 100}%` }}
                />
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full mt-6 gap-2" 
              onClick={() => handleUse(s.category_name)}
            >
              <Copy className="h-3 w-3" />
              Use this category
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
