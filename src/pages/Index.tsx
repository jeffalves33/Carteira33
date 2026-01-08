import { useState } from 'react';
import { useSavingsData } from '@/hooks/useSavingsData';
import { TotalCard } from '@/components/TotalCard';
import { MemberCard } from '@/components/MemberCard';
import { AddMemberForm } from '@/components/AddMemberForm';
import { MonthlyContribution } from '@/components/MonthlyContribution';
import { NewMonthForm } from '@/components/NewMonthForm';
import { BottomNav } from '@/components/BottomNav';
import { PiggyBank, Users, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';

type Tab = 'home' | 'history' | 'members' | 'settings';

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const {
    members,
    monthlyAmount,
    isLoading,
    addMember,
    removeMember,
    setContribution,
    setMonthlyAmount,
    getMemberTotals,
    getTotalSaved,
    getMonths,
    getMonthContributions,
  } = useSavingsData();

  const totalSaved = getTotalSaved();
  const memberTotals = getMemberTotals();
  const months = getMonths();

  const handleCreateMonth = (month: string) => {
    // Initialize all members for this month as unpaid
    members.forEach(member => {
      setContribution(member.id, month, false);
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <PiggyBank className="w-12 h-12 text-primary animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="gradient-primary pt-12 pb-8 px-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <PiggyBank className="w-8 h-8 text-primary-foreground" />
            <h1 className="text-xl font-bold text-primary-foreground">Poupança Conjunta</h1>
          </div>
          <TotalCard total={totalSaved} />
        </div>
      </header>

      {/* Content */}
      <main className="px-4 -mt-4">
        <div className="max-w-lg mx-auto space-y-6">
          {activeTab === 'home' && (
            <>
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card rounded-xl p-4 shadow-card">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">Membros</span>
                  </div>
                  <p className="text-2xl font-bold text-card-foreground">{members.length}</p>
                </div>
                <div className="bg-card rounded-xl p-4 shadow-card">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Valor/mês</span>
                  </div>
                  <p className="text-2xl font-bold text-card-foreground">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(monthlyAmount)}
                  </p>
                </div>
              </div>

              {/* New Month Form */}
              <NewMonthForm
                members={members}
                monthlyAmount={monthlyAmount}
                onSetMonthlyAmount={setMonthlyAmount}
                onCreateMonth={handleCreateMonth}
                existingMonths={months}
              />

              {/* Latest Month */}
              {months.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-3">Mês Atual</h2>
                  <MonthlyContribution
                    month={months[0]}
                    members={members}
                    contributions={getMonthContributions(months[0])}
                    monthlyAmount={monthlyAmount}
                    onSetContribution={setContribution}
                  />
                </div>
              )}

              {/* Member Overview */}
              {memberTotals.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-3">Participação</h2>
                  <div className="space-y-2">
                    {memberTotals.map(({ member, total }) => (
                      <MemberCard
                        key={member.id}
                        member={member}
                        total={total}
                        percentage={totalSaved > 0 ? (total / totalSaved) * 100 : 0}
                        onRemove={removeMember}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'history' && (
            <div className="pt-4">
              <h2 className="text-lg font-semibold text-foreground mb-4">Histórico de Contribuições</h2>
              {months.length === 0 ? (
                <div className="text-center py-12">
                  <PiggyBank className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">Nenhuma contribuição registrada</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {months.map(month => (
                    <MonthlyContribution
                      key={month}
                      month={month}
                      members={members}
                      contributions={getMonthContributions(month)}
                      monthlyAmount={monthlyAmount}
                      onSetContribution={setContribution}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'members' && (
            <div className="pt-4 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Gerenciar Membros</h2>
              <AddMemberForm onAdd={addMember} />
              
              {members.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">Adicione os membros da poupança</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {memberTotals.map(({ member, total }) => (
                    <MemberCard
                      key={member.id}
                      member={member}
                      total={total}
                      percentage={totalSaved > 0 ? (total / totalSaved) * 100 : 0}
                      onRemove={removeMember}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="pt-4 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Configurações</h2>
              
              <div className="bg-card rounded-xl p-4 shadow-card space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Valor mensal padrão
                  </label>
                  <Input
                    type="number"
                    value={monthlyAmount || ''}
                    onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                    placeholder="0,00"
                    className="bg-muted"
                  />
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 shadow-card">
                <h3 className="font-medium mb-2">Sobre</h3>
                <p className="text-sm text-muted-foreground">
                  App para controle de poupança conjunta. Os dados são salvos localmente no dispositivo.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
