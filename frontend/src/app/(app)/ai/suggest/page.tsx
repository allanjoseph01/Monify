'use client';

import { useState } from 'react';
import { Lightbulb, Send, Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import api from '@/lib/api';
import { SuggestResponse, CategorySuggestion } from '@/types';
import CategorySuggest from '@/components/ai/CategorySuggest';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/utils';

export default function SuggestPage() {
  const [description, setDescription] = useState('');
  const [suggestions, setSuggestions] = useState<CategorySuggestion[]>([]);
  const [loading, setLoading] = useState(false);

  const getSuggestions = async () => {
    if (!description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/ai/suggest-category', { description });
      setSuggestions(res.data.suggestions);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setDescription('');
    setSuggestions([]);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-12 py-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-text-primary">Suggest Category</h2>
        <p className="text-text-secondary">Type a transaction description and let Monify AI find the best category.</p>
      </div>

      {/* Input Area */}
      <div className="space-y-4 rounded-2xl bg-surface p-6 border border-border shadow-sm">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-secondary">Describe your transaction</label>
          <Textarea
            placeholder="e.g. Monthly Netflix subscription, Petrol at Shell station, Dinner at Taj..."
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="resize-none text-lg p-4"
          />
        </div>
        <div className="flex gap-3">
          <Button 
            className="flex-1 h-12 text-base gap-2" 
            onClick={getSuggestions}
            disabled={loading}
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            Get Suggestions
          </Button>
          <Button 
            variant="outline" 
            className="h-12 w-12 p-0 text-text-muted hover:text-danger" 
            onClick={handleClear}
            disabled={loading}
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {loading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map(i => <LoadingSkeleton key={i} type="card" />)}
          </div>
        ) : suggestions.length > 0 ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest px-1">AI Recommendations</h3>
            <CategorySuggest suggestions={suggestions} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
