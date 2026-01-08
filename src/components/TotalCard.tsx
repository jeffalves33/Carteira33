import { Wallet } from 'lucide-react';

interface TotalCardProps {
  total: number;
}

export function TotalCard({ total }: TotalCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="gradient-primary rounded-2xl p-6 shadow-elevated animate-fade-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
          <Wallet className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-primary-foreground/80 font-medium">Total Guardado</span>
      </div>
      <p className="text-3xl font-bold text-primary-foreground">
        {formatCurrency(total)}
      </p>
    </div>
  );
}
