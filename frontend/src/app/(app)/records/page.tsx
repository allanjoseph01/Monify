'use client';

import { useEffect, useState } from 'react';
import { Plus, ReceiptText, ChevronLeft, ChevronRight } from 'lucide-react';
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

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [totalRecords, setTotalRecords] = useState(0);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const params: any = {
        page,
        limit,
      };
      if (type !== 'ALL') params.type = type;
      if (search) params.search = search;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const res = await api.get('/records', { params });
      setRecords(res.data);
      if ((res as any).pagination) {
        setTotalRecords((res as any).pagination.total);
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [type, search, startDate, endDate, page, limit]);

  const handleTypeChange = (newType: TransactionType | 'ALL') => {
    setType(newType);
    setPage(1);
  };

  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
    setPage(1);
  };

  const handleStartDateChange = (newDate: string) => {
    setStartDate(newDate);
    setPage(1);
  };

  const handleEndDateChange = (newDate: string) => {
    setEndDate(newDate);
    setPage(1);
  };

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
        setType={handleTypeChange}
        search={search}
        setSearch={handleSearchChange}
        startDate={startDate}
        setStartDate={handleStartDateChange}
        endDate={endDate}
        setEndDate={handleEndDateChange}
        onClear={() => {
          setType('ALL');
          setSearch('');
          setStartDate('');
          setEndDate('');
          setPage(1);
        }}
      />

      {loading ? (
        <LoadingSkeleton type="table" />
      ) : records.length > 0 ? (
        <>
          <RecordsTable 
            records={records} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
          
          {/* Pagination Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border">
            <div className="text-xs text-text-secondary">
              Showing <span className="font-semibold">{Math.min(totalRecords, (page - 1) * limit + 1)}</span> to{' '}
              <span className="font-semibold">{Math.min(totalRecords, page * limit)}</span> of{' '}
              <span className="font-semibold">{totalRecords}</span> transactions
            </div>
            
            <div className="flex items-center gap-4">
              {/* Limit selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-text-secondary">Rows per page:</span>
                <select
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value));
                    setPage(1);
                  }}
                  className="bg-surface text-text-primary border border-border rounded-lg text-xs px-2 py-1 outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-xs font-semibold text-text-primary px-2">
                  Page {page} of {Math.ceil(totalRecords / limit) || 1}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage((p) => Math.min(Math.ceil(totalRecords / limit), p + 1))}
                  disabled={page >= Math.ceil(totalRecords / limit)}
                  className="h-8 w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </>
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
