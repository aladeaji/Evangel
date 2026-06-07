import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Convert } from '@/types/convert';
import { StatusBadge } from './StatusBadge';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';
import { formatDate } from '@/utils/stats';

interface ConvertCardProps {
  convert: Convert;
  onPress: () => void;
  onStatusToggle: () => void;
  onDelete: () => void;
}

export function ConvertCard({ convert, onPress, onStatusToggle, onDelete }: ConvertCardProps) {
  const handleDelete = () => {
    Alert.alert(
      'Delete Convert',
      `Are you sure you want to remove ${convert.name} from the follow-up list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{convert.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{convert.name}</Text>
          <View style={styles.metaRow}>
            <Ionicons name="call-outline" size={14} color={Colors.textMuted} />
            <Text style={styles.meta}>{convert.phone}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="person-outline" size={14} color={Colors.textMuted} />
            <Text style={styles.meta}>{convert.followUpLeader}</Text>
          </View>
        </View>
        <StatusBadge status={convert.status} size="sm" />
      </View>

      <View style={styles.footer}>
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={14} color={Colors.textMuted} />
          <Text style={styles.date}>Added {formatDate(convert.createdAt)}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, convert.status === 'contacted' && styles.actionBtnActive]}
            onPress={onStatusToggle}
          >
            <Ionicons
              name={convert.status === 'contacted' ? 'checkmark-circle' : 'time-outline'}
              size={18}
              color={convert.status === 'contacted' ? Colors.success : Colors.accent}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={18} color={Colors.error} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    ...Theme.shadow.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Theme.spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: Theme.fontSize.lg,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: Theme.fontSize.md,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  meta: {
    fontSize: Theme.fontSize.sm,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Theme.spacing.md,
    paddingTop: Theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  date: {
    fontSize: Theme.fontSize.xs,
    color: Colors.textMuted,
  },
  actions: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
  },
});
