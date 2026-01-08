import { useState } from 'react';
import { Check, X, Calendar } from 'lucide-react';
import { Member, Contribution } from '@/types/savings';
import { Button } from '@/components/ui/button';

interface MonthlyContributionProps {
  month: string;
  members: Member[];
  contributions: Contribution[];
  monthlyAmount: number;
  onSetContribution: (memberId: string, month: string, paid: boolean) => void;
}

export function MonthlyContribution({
  month,
  members,
  contributions,
  monthlyAmount,
  onSetContribution,
}: MonthlyContributionProps) {
  const formatMonth = (monthStr: string) => {
    const [year, monthNum] = monthStr.split('-');
    const date = new Date(parseInt(year), parseInt(monthNum) - 1);
    return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getMemberContribution = (memberId: string) => {
    return contributions.find(c => c.memberId === memberId && c.month === month);
  };

  const paidCount = contributions.filter(c => c.month === month && c.paid).length;

  return (
    <div className="bg-card rounded-xl p-4 shadow-card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="font-semibold capitalize">{formatMonth(month)}</span>
        </div>
        <span className="text-sm text-muted-foreground">
          {paidCount}/{members.length} pagaram
        </span>
      </div>
      
      <div className="space-y-2">
        {members.map(member => {
          const contribution = getMemberContribution(member.id);
          const paid = contribution?.paid ?? false;

          return (
            <div
              key={member.id}
              className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                paid ? 'bg-success/10' : 'bg-muted'
              }`}
            >
              <div>
                <p className="font-medium text-card-foreground">{member.name}</p>
                <p className="text-sm text-muted-foreground">{formatCurrency(monthlyAmount)}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={paid ? "default" : "outline"}
                  className={paid ? "bg-success hover:bg-success/90" : ""}
                  onClick={() => onSetContribution(member.id, month, true)}
                >
                  <Check className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant={!paid ? "destructive" : "outline"}
                  onClick={() => onSetContribution(member.id, month, false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
