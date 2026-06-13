import { Card, CardContent } from "@/components/ui/card";
import { Category } from "@/types";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import DynamicIcon from "../shared/DynamicIcon";

interface CategoryListProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
}

export default function CategoryList({ categories, onEdit, onDelete }: CategoryListProps) {
  const { user } = useAuthStore();
  const isAdmin = user?.roles.some(r => r.code === 'ADMIN');

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <Card key={category.id} className="relative overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group">
          {/* Accent bar */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-1.5" 
            style={{ backgroundColor: category.color || '#5B8FA8' }}
          />
          
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted text-text-primary"
                  style={{ color: category.color || '#2C5F8A' }}
                >
                  <DynamicIcon name={category.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary">{category.name}</h3>
                  {category.description && (
                    <p className="text-xs text-text-secondary line-clamp-1 mt-0.5">
                      {category.description}
                    </p>
                  )}
                </div>
              </div>

              {isAdmin && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-text-secondary hover:text-primary hover:bg-accent-light"
                    onClick={() => onEdit(category)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-text-secondary hover:text-danger hover:bg-danger-light"
                    onClick={() => onDelete(category.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
