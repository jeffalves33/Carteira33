import { User, Trash2 } from 'lucide-react';
import { Member } from '@/types/savings';

interface MemberCardProps {
  member: Member;
  total: number;
  percentage: number;
  onRemove: (id: string) => void;
}

export function MemberCard({ member, total, percentage, onRemove }: MemberCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="bg-card rounded-xl p-4 shadow-card animate-slide-up flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <User className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-card-foreground">{member.name}</p>
          <p className="text-sm text-muted-foreground">{formatCurrency(total)}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <span className="text-lg font-bold text-primary">{percentage.toFixed(1)}%</span>
        </div>
        <button
          onClick={() => onRemove(member.id)}
          className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
