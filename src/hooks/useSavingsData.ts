import { useState, useEffect, useCallback } from 'react';
import { Member, Contribution } from '@/types/savings';
import { supabase } from '@/lib/supabase';

export function useSavingsData() {
  const [members, setMembers] = useState<Member[]>([]);
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [monthlyAmount, setMonthlyAmountState] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from Supabase
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [membersRes, contributionsRes, settingsRes] = await Promise.all([
        supabase.from('members').select('*').order('created_at', { ascending: true }),
        supabase.from('contributions').select('*'),
        supabase.from('settings').select('*').limit(1).maybeSingle(),
      ]);

      if (membersRes.data) {
        setMembers(membersRes.data.map(m => ({
          id: m.id,
          name: m.name,
          createdAt: m.created_at,
        })));
      }

      if (contributionsRes.data) {
        setContributions(contributionsRes.data.map(c => ({
          id: c.id,
          memberId: c.member_id,
          month: c.month,
          amount: c.amount,
          paid: c.paid,
          createdAt: c.created_at,
        })));
      }

      if (settingsRes.data) {
        setMonthlyAmountState(settingsRes.data.monthly_amount);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Set monthly amount
  const setMonthlyAmount = useCallback(async (amount: number) => {
    setMonthlyAmountState(amount);
    
    const { data: existing } = await supabase.from('settings').select('id').limit(1).maybeSingle();
    
    if (existing) {
      await supabase.from('settings').update({ monthly_amount: amount, updated_at: new Date().toISOString() }).eq('id', existing.id);
    } else {
      await supabase.from('settings').insert({ monthly_amount: amount });
    }
  }, []);

  // Add member
  const addMember = useCallback(async (name: string) => {
    const { data, error } = await supabase
      .from('members')
      .insert({ name })
      .select()
      .single();

    if (error) {
      console.error('Error adding member:', error);
      return null;
    }

    const newMember: Member = {
      id: data.id,
      name: data.name,
      createdAt: data.created_at,
    };
    
    setMembers(prev => [...prev, newMember]);
    return newMember;
  }, []);

  // Remove member
  const removeMember = useCallback(async (id: string) => {
    await supabase.from('contributions').delete().eq('member_id', id);
    await supabase.from('members').delete().eq('id', id);
    
    setMembers(prev => prev.filter(m => m.id !== id));
    setContributions(prev => prev.filter(c => c.memberId !== id));
  }, []);

  // Add or update contribution
  const setContribution = useCallback(async (memberId: string, month: string, paid: boolean) => {
    const existing = contributions.find(c => c.memberId === memberId && c.month === month);
    
    if (existing) {
      await supabase
        .from('contributions')
        .update({ paid, amount: monthlyAmount })
        .eq('id', existing.id);
      
      setContributions(prev => prev.map(c => 
        c.id === existing.id ? { ...c, paid, amount: monthlyAmount } : c
      ));
    } else {
      const { data, error } = await supabase
        .from('contributions')
        .insert({ member_id: memberId, month, amount: monthlyAmount, paid })
        .select()
        .single();

      if (!error && data) {
        const newContribution: Contribution = {
          id: data.id,
          memberId: data.member_id,
          month: data.month,
          amount: data.amount,
          paid: data.paid,
          createdAt: data.created_at,
        };
        setContributions(prev => [...prev, newContribution]);
      }
    }
  }, [contributions, monthlyAmount]);

  // Get member totals
  const getMemberTotals = useCallback(() => {
    return members.map(member => {
      const memberContributions = contributions.filter(c => c.memberId === member.id && c.paid);
      const total = memberContributions.reduce((sum, c) => sum + c.amount, 0);
      return { member, total, contributionCount: memberContributions.length };
    });
  }, [members, contributions]);

  // Get total saved
  const getTotalSaved = useCallback(() => {
    return contributions.filter(c => c.paid).reduce((sum, c) => sum + c.amount, 0);
  }, [contributions]);

  // Get unique months
  const getMonths = useCallback(() => {
    const months = [...new Set(contributions.map(c => c.month))];
    return months.sort((a, b) => b.localeCompare(a));
  }, [contributions]);

  // Get contributions for a specific month
  const getMonthContributions = useCallback((month: string) => {
    return contributions.filter(c => c.month === month);
  }, [contributions]);

  return {
    members,
    contributions,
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
  };
}
