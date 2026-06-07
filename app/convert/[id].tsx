import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useConverts } from '@/context/ConvertsContext';
import { FormInput } from '@/components/FormInput';
import { Button } from '@/components/Button';
import { StatusBadge } from '@/components/StatusBadge';
import { validateConvertForm, hasValidationErrors } from '@/utils/validation';
import { formatDate } from '@/utils/stats';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';

export default function ConvertDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getConvert, updateConvert, updateStatus, deleteConvert } = useConverts();
  const convert = getConvert(id);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(convert?.name ?? '');
  const [phone, setPhone] = useState(convert?.phone ?? '');
  const [followUpLeader, setFollowUpLeader] = useState(convert?.followUpLeader ?? '');
  const [notes, setNotes] = useState(convert?.notes ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (!convert) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={48} color={Colors.textMuted} />
        <Text style={styles.notFoundText}>Convert not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" />
      </View>
    );
  }

  const handleSave = async () => {
    const validationErrors = validateConvertForm({
      name,
      phone,
      followUpLeader,
      notes,
    });
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors as Record<string, string>);
      return;
    }

    setSaving(true);
    try {
      await updateConvert(id, { name, phone, followUpLeader, notes });
      setEditing(false);
      setErrors({});
      Alert.alert('Saved', 'Convert details updated successfully.');
    } catch {
      Alert.alert('Error', 'Failed to update convert.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Convert',
      `Remove ${convert.name} from the follow-up list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteConvert(id);
            router.back();
          },
        },
      ]
    );
  };

  const toggleStatus = async () => {
    const newStatus = convert.status === 'pending' ? 'contacted' : 'pending';
    await updateStatus(id, newStatus);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{convert.name.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.name}>{convert.name}</Text>
          <StatusBadge status={convert.status} />
          <Text style={styles.date}>Registered on {formatDate(convert.createdAt)}</Text>
        </View>

        {editing ? (
          <View style={styles.form}>
            <FormInput
              label="Full Name"
              value={name}
              onChangeText={setName}
              error={errors.name}
              required
            />
            <FormInput
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              error={errors.phone}
              required
              keyboardType="phone-pad"
            />
            <FormInput
              label="Follow-Up Leader"
              value={followUpLeader}
              onChangeText={setFollowUpLeader}
              error={errors.followUpLeader}
              required
            />
            <FormInput
              label="Notes"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
            />
            <View style={styles.buttonRow}>
              <Button
                title="Cancel"
                onPress={() => {
                  setEditing(false);
                  setName(convert.name);
                  setPhone(convert.phone);
                  setFollowUpLeader(convert.followUpLeader);
                  setNotes(convert.notes);
                  setErrors({});
                }}
                variant="outline"
                style={styles.halfButton}
              />
              <Button
                title="Save"
                onPress={handleSave}
                loading={saving}
                style={styles.halfButton}
              />
            </View>
          </View>
        ) : (
          <View style={styles.detailsCard}>
            <DetailRow icon="call-outline" label="Phone" value={convert.phone} />
            <DetailRow icon="person-outline" label="Follow-Up Leader" value={convert.followUpLeader} />
            {convert.notes ? (
              <DetailRow icon="document-text-outline" label="Notes" value={convert.notes} />
            ) : null}

            <View style={styles.buttonRow}>
              <Button
                title={convert.status === 'pending' ? 'Mark Contacted' : 'Mark Pending'}
                onPress={toggleStatus}
                variant="secondary"
                style={styles.halfButton}
              />
              <Button title="Edit" onPress={() => setEditing(true)} variant="outline" style={styles.halfButton} />
            </View>
            <Button title="Delete Convert" onPress={handleDelete} variant="danger" />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <Ionicons name={icon} size={18} color={Colors.primary} />
      </View>
      <View style={styles.detailContent}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xxl,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.md,
    padding: Theme.spacing.lg,
  },
  notFoundText: {
    fontSize: Theme.fontSize.lg,
    color: Colors.textSecondary,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.xl,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadow.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Theme.spacing.md,
  },
  avatarText: {
    fontSize: Theme.fontSize.xxl,
    fontWeight: '800',
    color: Colors.white,
  },
  name: {
    fontSize: Theme.fontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Theme.spacing.sm,
  },
  date: {
    fontSize: Theme.fontSize.sm,
    color: Colors.textMuted,
    marginTop: Theme.spacing.sm,
  },
  form: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadow.md,
  },
  detailsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    gap: Theme.spacing.md,
    ...Theme.shadow.md,
  },
  detailRow: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
    paddingBottom: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: Theme.fontSize.xs,
    color: Colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: Theme.fontSize.md,
    color: Colors.text,
    lineHeight: 22,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
    marginTop: Theme.spacing.sm,
  },
  halfButton: {
    flex: 1,
  },
});
