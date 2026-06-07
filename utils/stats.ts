import { Convert, DashboardStats } from '@/types/convert';

export function calculateStats(converts: Convert[]): DashboardStats {
  const totalConverts = converts.length;
  const contactedConverts = converts.filter((c) => c.status === 'contacted').length;
  const pendingConverts = converts.filter((c) => c.status === 'pending').length;

  const leaders = new Set(
    converts.map((c) => c.followUpLeader.trim().toLowerCase()).filter(Boolean)
  );

  const completionRate =
    totalConverts > 0 ? Math.round((contactedConverts / totalConverts) * 100) : 0;

  return {
    totalConverts,
    activeLeaders: leaders.size,
    contactedConverts,
    pendingConverts,
    completionRate,
  };
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getLeaderBreakdown(converts: Convert[]): { leader: string; count: number }[] {
  const map = new Map<string, number>();

  converts.forEach((c) => {
    const leader = c.followUpLeader.trim();
    if (leader) {
      map.set(leader, (map.get(leader) || 0) + 1);
    }
  });

  return Array.from(map.entries())
    .map(([leader, count]) => ({ leader, count }))
    .sort((a, b) => b.count - a.count);
}
