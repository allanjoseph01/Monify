'use client';

import { useEffect, useState, useMemo } from 'react';
import { Plus, ReceiptText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';
import { FinancialRecord, TransactionType } from '@/types';
import RecordsTable from '@/components/records/RecordsTable';
import RecordFilters from '@/components/records/RecordFilters';
import RecordForm from '@/components/records/RecordForm';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/authStore';
import { getErrorMessage } from '@/lib/utils';

export default function RecordsPage() {
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<FinancialRecord | null>(null);
  const { user } = useAuthStore();
  
  const isAdmin = user?.roles.some(r => r.code === 'ADMIN');
  const isUser = user?.roles.some(r => r.code === 'USER');
  const canAddTransaction = isAdmin || isUser;

  // Filters state
  const [type, setType] = useState<TransactionType | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await api.get('/records');
      setRecords(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesType = type === 'ALL' || record.type === type;
      const matchesSearch = record.description.toLowerCase().includes(search.toLowerCase());
      
      let matchesDate = true;
      if (startDate) {
        matchesDate = matchesDate && new Date(record.date) >= new Date(startDate);
      }
      if (endDate) {
        matchesDate = matchesDate && new Date(record.date) <= new Date(endDate);
      }

      return matchesType && matchesSearch && matchesDate;
    });
  }, [records, type, search, startDate, endDate]);

  const handleEdit = (record: FinancialRecord) => {
    setSelectedRecord(record);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this transaction?')) return;
    
    try {
      await api.delete(`/records/${id}`);
      toast.success('Transaction deleted');
      fetchRecords();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleAdd = () => {
    setSelectedRecord(null);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Transactions</h2>
          <p className="text-sm text-text-secondary">Manage your income and expenses</p>
        </div>
        {canAddTransaction && (
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Transaction
          </Button>
        )}
      </div>

      <RecordFilters
        type={type}
        setType={setType}
        search={search}
        setSearch={setSearch}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        onClear={() => {
          setType('ALL');
          setSearch('');
          setStartDate('');
          setEndDate('');
        }}
      />

      {loading ? (
        <LoadingSkeleton type="table" />
      ) : filteredRecords.length > 0 ? (
        <RecordsTable 
          records={filteredRecords} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      ) : (
        <EmptyState
          icon={ReceiptText}
          title="No transactions found"
          description={search || type !== 'ALL' ? "Try adjusting your filters to find what you're looking for." : "Start by adding your first transaction."}
          action={canAddTransaction && !search && type === 'ALL' ? (
            <Button variant="outline" onClick={handleAdd}>Add Transaction</Button>
          ) : null}
        />
      )}

      <RecordForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        record={selectedRecord}
        onSuccess={fetchRecords}
      />
    </div>
  );
}
