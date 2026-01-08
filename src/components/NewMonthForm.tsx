import { useState } from 'react';
import { Plus, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Member } from '@/types/savings';

interface NewMonthFormProps {
  members: Member[];
  monthlyAmount: number;
  onSetMonthlyAmount: (amount: number) => void;
  onCreateMonth: (month: string) => void;
  existingMonths: string[];
}

export function NewMonthForm({
  members,
  monthlyAmount,
  onSetMonthlyAmount,
  onCreateMonth,
  existingMonths,
}: NewMonthFormProps) {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const handleCreateMonth = () => {
    if (selectedMonth && !existingMonths.includes(selectedMonth)) {
      onCreateMonth(selectedMonth);
    }
  };

  const monthExists = existingMonths.includes(selectedMonth);

  return (
    <div className="bg-card rounded-xl p-4 shadow-card space-y-4 animate-fade-in">
      <h3 className="font-semibold text-card-foreground flex items-center gap-2">
        <Plus className="w-4 h-4 text-primary" />
        Nova Contribuição Mensal
      </h3>

      <div className="space-y-3">
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">
            Valor mensal por pessoa
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="number"
              value={monthlyAmount || ''}
              onChange={(e) => onSetMonthlyAmount(Number(e.target.value))}
              placeholder="0,00"
              className="pl-9 bg-muted border-border"
            />
          </div>
        </div>

        <div>
          <label className="text-sm text-muted-foreground mb-1 block">
            Mês de referência
          </label>
          <Input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-muted border-border"
          />
        </div>

        <Button
          onClick={handleCreateMonth}
          disabled={!selectedMonth || monthExists || members.length === 0 || monthlyAmount <= 0}
          className="w-full"
        >
          {monthExists ? 'Mês já existe' : 'Iniciar Mês'}
        </Button>

        {members.length === 0 && (
          <p className="text-sm text-warning text-center">
            Adicione membros primeiro
          </p>
        )}
      </div>
    </div>
  );
}
