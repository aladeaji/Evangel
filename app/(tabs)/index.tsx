import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useConverts } from '@/context/ConvertsContext';
import { StatCard } from '@/components/StatCard';
import { ProgressChart } from '@/components/ProgressChart';
import { getLeaderBreakdown } from '@/utils/stats';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';

export default function DashboardScreen() {
  const { stats, converts, loading, refresh } = useConverts();
  const [refreshing, setRefreshing] = React.useState(false);
  const leaderBreakdown = getLeaderBreakdown(converts);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  if (loading && converts.length === 0) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
      }
    >
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.hero}>
        <Text style={styles.heroTitle}>Evangel</Text>
        <Text style={styles.heroTagline}>Helping Every New Convert Receive Consistent Care.</Text>
      </LinearGradient>

      <View style={styles.statsGrid}>
        <StatCard
          title="Total Converts"
          value={stats.totalConverts}
          icon="people"
          color={Colors.primary}
        />
        <StatCard
          title="Active Leaders"
          value={stats.activeLeaders}
          icon="ribbon"
          color={Colors.accent}
        />
        <StatCard
          title="Contacted"
          value={stats.contactedConverts}
          icon="checkmark-circle"
          color={Colors.success}
          subtitle={`${stats.pendingConverts} pending`}
        />
        <StatCard
          title="Completion Rate"
          value={`${stats.completionRate}%`}
          icon="trending-up"
          color={Colors.primaryLight}
        />
      </View>

      <Text style={styles.sectionTitle}>Follow-Up Progress</Text>
      <ProgressChart
        completionRate={stats.completionRate}
        contacted={stats.contactedConverts}
        pending={stats.pendingConverts}
      />

      {leaderBreakdown.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Leader Assignments</Text>
          <View style={styles.leaderCard}>
            {leaderBreakdown.map((item, index) => (
              <View
                key={item.leader}
                style={[styles.leaderRow, index < leaderBreakdown.length - 1 && styles.leaderBorder]}
              >
                <View style={styles.leaderInfo}>
                  <View style={styles.leaderAvatar}>
                    <Text style={styles.leaderInitial}>{item.leader.charAt(0).toUpperCase()}</Text>
                  </View>
                  <Text style={styles.leaderName}>{item.leader}</Text>
                </View>
                <View style={styles.leaderCount}>
                  <Text style={styles.leaderCountText}>{item.count}</Text>
                  <Text style={styles.leaderCountLabel}>converts</Text>
                </View>
              </View>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: Theme.spacing.xxl,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  hero: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xl,
    borderBottomLeftRadius: Theme.borderRadius.xl,
    borderBottomRightRadius: Theme.borderRadius.xl,
  },
  heroTitle: {
    fontSize: Theme.fontSize.hero,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: Theme.spacing.xs,
  },
  heroTagline: {
    fontSize: Theme.fontSize.sm,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.md,
    padding: Theme.spacing.lg,
    marginTop: -Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: Theme.fontSize.lg,
    fontWeight: '700',
    color: Colors.text,
    paddingHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
    marginTop: Theme.spacing.sm,
  },
  leaderCard: {
    marginHorizontal: Theme.spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadow.md,
  },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.md,
  },
  leaderBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  leaderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  leaderAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaderInitial: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: Theme.fontSize.md,
  },
  leaderName: {
    fontSize: Theme.fontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  leaderCount: {
    alignItems: 'flex-end',
  },
  leaderCountText: {
    fontSize: Theme.fontSize.lg,
    fontWeight: '800',
    color: Colors.primary,
  },
  leaderCountLabel: {
    fontSize: Theme.fontSize.xs,
    color: Colors.textMuted,
  },
});
