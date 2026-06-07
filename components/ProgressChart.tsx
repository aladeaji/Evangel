import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';

interface ProgressChartProps {
  completionRate: number;
  contacted: number;
  pending: number;
}

export function ProgressChart({ completionRate, contacted, pending }: ProgressChartProps) {
  const size = 140;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (completionRate / 100) * circumference;

  const total = contacted + pending;
  const contactedPercent = total > 0 ? (contacted / total) * 100 : 0;
  const pendingPercent = total > 0 ? (pending / total) * 100 : 0;

  return (
    <View style={styles.container}>
      <View style={styles.chartRow}>
        <View style={styles.ringContainer}>
          <Svg width={size} height={size}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={Colors.border}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={Colors.primary}
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={`${progress} ${circumference}`}
              strokeLinecap="round"
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
            />
          </Svg>
          <View style={styles.ringLabel}>
            <Text style={styles.rateValue}>{completionRate}%</Text>
            <Text style={styles.rateLabel}>Complete</Text>
          </View>
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.success }]} />
            <View style={styles.legendText}>
              <Text style={styles.legendTitle}>Contacted</Text>
              <Text style={styles.legendValue}>{contacted}</Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[styles.barFill, { width: `${contactedPercent}%`, backgroundColor: Colors.success }]}
              />
            </View>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.accent }]} />
            <View style={styles.legendText}>
              <Text style={styles.legendTitle}>Pending</Text>
              <Text style={styles.legendValue}>{pending}</Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[styles.barFill, { width: `${pendingPercent}%`, backgroundColor: Colors.accent }]}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadow.md,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.lg,
  },
  ringContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringLabel: {
    position: 'absolute',
    alignItems: 'center',
  },
  rateValue: {
    fontSize: Theme.fontSize.xl,
    fontWeight: '800',
    color: Colors.primary,
  },
  rateLabel: {
    fontSize: Theme.fontSize.xs,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  legend: {
    flex: 1,
    gap: Theme.spacing.md,
  },
  legendItem: {
    gap: Theme.spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    left: 0,
    top: 6,
  },
  legendText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: Theme.spacing.md,
  },
  legendTitle: {
    fontSize: Theme.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  legendValue: {
    fontSize: Theme.fontSize.sm,
    fontWeight: '700',
    color: Colors.text,
  },
  barTrack: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    marginLeft: Theme.spacing.md,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
});
