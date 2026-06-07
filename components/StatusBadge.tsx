import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FollowUpStatus } from '@/types/convert';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';

interface StatusBadgeProps {
  status: FollowUpStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const isContacted = status === 'contacted';

  return (
    <View
      style={[
        styles.badge,
        size === 'sm' && styles.badgeSm,
        isContacted ? styles.contacted : styles.pending,
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'sm' && styles.textSm,
          isContacted ? styles.contactedText : styles.pendingText,
        ]}
      >
        {isContacted ? 'Contacted' : 'Pending'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Theme.spacing.sm + 4,
    paddingVertical: Theme.spacing.xs + 2,
    borderRadius: Theme.borderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 2,
  },
  pending: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
  },
  contacted: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  text: {
    fontSize: Theme.fontSize.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textSm: {
    fontSize: 10,
  },
  pendingText: {
    color: Colors.accentDark,
  },
  contactedText: {
    color: Colors.success,
  },
});
