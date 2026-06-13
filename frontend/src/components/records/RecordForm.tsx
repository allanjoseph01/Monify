'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DynamicIcon from '../shared/DynamicIcon';
import { Category, FinancialRecord, TransactionType } from '@/types';
import api from '@/lib/api';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/utils';

const schema = z.object({
  amount: z.number().positive('Amount must be positive'),
  type: z.enum(['INCOME', 'EXPENSE', 'TRANSFER']),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(1, 'Description is required'),
  categoryId: z.string().min(1, 'Category is required'),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface RecordFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record?: FinancialRecord | null;
  onSuccess: () => void;
}

export default function RecordForm({ open, onOpenChange, record, onSuccess }: RecordFormProps) {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const selectedType = watch('type');
  const selectedCategoryId = watch('categoryId');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to fetch categories');
      }
    };
    if (open) {
      fetchCategories();
    }
  }, [open]);

  useEffect(() => {
    if (record) {
      reset({
        amount: record.amount,
        type: record.type,
        date: new Date(record.date).toISOString().split('T')[0],
        description: record.description,
        categoryId: record.category.id,
        notes: record.notes || '',
      });
    } else {
      reset({
        amount: 0,
        type: 'EXPENSE',
        date: new Date().toISOString().split('T')[0],
        description: '',
        categoryId: '',
        notes: '',
      });
    }
  }, [record, reset, open]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (record) {
        await api.put(`/records/${record.id}`, data);
        toast.success('Transaction updated successfully');
      } else {
        await api.post('/records', data);
        toast.success('Transaction created successfully');
      }
      onSuccess();
      onOpenChange(false);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{record ? 'Edit Transaction' : 'Add Transaction'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register('amount', { valueAsNumber: true })}
                className={errors.amount ? 'border-danger' : ''}
              />
              {errors.amount && <p className="text-xs text-danger">{errors.amount.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select 
                value={selectedType}
                onValueChange={(val) => setValue('type', (val || 'EXPENSE') as TransactionType)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false} side="bottom">
                  <SelectItem value="INCOME">Income</SelectItem>
                  <SelectItem value="EXPENSE">Expense</SelectItem>
                  <SelectItem value="TRANSFER">Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                {...register('date')}
                className={errors.date ? 'border-danger' : ''}
              />
              {errors.date && <p className="text-xs text-danger">{errors.date.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="categoryId">Category</Label>
              <Select 
                value={selectedCategoryId}
                onValueChange={(val) => setValue('categoryId', val || '')}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category">
                    {selectedCategoryId && (
                      <div className="flex items-center gap-2">
                        {categories.find(c => c.id === selectedCategoryId) && (
                          <>
                            <div 
                              className="flex h-4 w-4 items-center justify-center rounded-sm"
                              style={{ color: categories.find(c => c.id === selectedCategoryId)?.color || '#2C5F8A' }}
                            >
                              <DynamicIcon name={categories.find(c => c.id === selectedCategoryId)?.icon} className="h-3 w-3" />
                            </div>
                            <span className="text-sm">{categories.find(c => c.id === selectedCategoryId)?.name}</span>
                          </>
                        )}
                      </div>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false} side="bottom">
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      <div className="flex items-center gap-2">
                        <div 
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-muted"
                          style={{ color: cat.color || '#2C5F8A' }}
                        >
                          <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-sm font-medium">{cat.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.categoryId && <p className="text-xs text-danger">{errors.categoryId.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="e.g. Grocery shopping"
              {...register('description')}
              className={errors.description ? 'border-danger' : ''}
            />
            {errors.description && <p className="text-xs text-danger">{errors.description.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add extra details..."
              {...register('notes')}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : record ? 'Save Changes' : 'Add Transaction'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
