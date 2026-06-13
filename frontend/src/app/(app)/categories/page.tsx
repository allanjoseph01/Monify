'use client';

import { useEffect, useState } from 'react';
import { Plus, Tags } from 'lucide-react';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';
import { Category } from '@/types';
import CategoryList from '@/components/categories/CategoryList';
import CategoryForm from '@/components/categories/CategoryForm';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/authStore';
import { getErrorMessage } from '@/lib/utils';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const { user } = useAuthStore();
  const isAdmin = user?.roles.some(r => r.code === 'ADMIN');

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category? All transactions linked to it will be affected.')) return;
    
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted');
      fetchCategories();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleAdd = () => {
    setSelectedCategory(null);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Categories</h2>
          <p className="text-sm text-text-secondary">Organise your transactions with custom categories</p>
        </div>
        {isAdmin && (
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Category
          </Button>
        )}
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => <LoadingSkeleton key={i} type="card" />)}
        </div>
      ) : categories.length > 0 ? (
        <CategoryList 
          categories={categories} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      ) : (
        <EmptyState
          icon={Tags}
          title="No categories found"
          description="Create your first category to start organising your finances."
          action={isAdmin ? (
            <Button variant="outline" onClick={handleAdd}>Create Category</Button>
          ) : null}
        />
      )}

      <CategoryForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        category={selectedCategory}
        onSuccess={fetchCategories}
      />
    </div>
  );
}
