import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useConverts } from '@/context/ConvertsContext';
import { FormInput } from '@/components/FormInput';
import { Button } from '@/components/Button';
import { validateConvertForm, hasValidationErrors } from '@/utils/validation';
import { ConvertFormData } from '@/types/convert';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';

const INITIAL_FORM: ConvertFormData = {
  name: '',
  phone: '',
  followUpLeader: '',
  notes: '',
};

export default function AddConvertScreen() {
  const router = useRouter();
  const { addConvert } = useConverts();
  const [form, setForm] = useState<ConvertFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: keyof ConvertFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async () => {
    const validationErrors = validateConvertForm(form);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors as Record<string, string>);
      return;
    }

    setSubmitting(true);
    try {
      await addConvert(form);
      setForm(INITIAL_FORM);
      setErrors({});
      Alert.alert('Success', `${form.name.trim()} has been registered for follow-up.`, [
        { text: 'View List', onPress: () => router.push('/(tabs)/converts') },
        { text: 'Add Another', style: 'cancel' },
      ]);
    } catch {
      Alert.alert('Error', 'Failed to save convert. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Register New Convert</Text>
          <Text style={styles.headerSubtitle}>
            Fill in the details below. The record will be saved locally and assigned for follow-up.
          </Text>
        </View>

        <View style={styles.form}>
          <FormInput
            label="Full Name"
            placeholder="Enter convert's full name"
            value={form.name}
            onChangeText={(v) => updateField('name', v)}
            error={errors.name}
            required
            autoCapitalize="words"
          />
          <FormInput
            label="Phone Number"
            placeholder="e.g. +1 555 123 4567"
            value={form.phone}
            onChangeText={(v) => updateField('phone', v)}
            error={errors.phone}
            required
            keyboardType="phone-pad"
          />
          <FormInput
            label="Follow-Up Leader"
            placeholder="Assign a follow-up leader"
            value={form.followUpLeader}
            onChangeText={(v) => updateField('followUpLeader', v)}
            error={errors.followUpLeader}
            required
            autoCapitalize="words"
          />
          <FormInput
            label="Notes"
            placeholder="Add any relevant notes (optional)"
            value={form.notes}
            onChangeText={(v) => updateField('notes', v)}
            multiline
            numberOfLines={4}
          />
        </View>

        <Button title="Register Convert" onPress={handleSubmit} loading={submitting} />
      </ScrollView>
    </KeyboardAvoidingView>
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
  header: {
    marginBottom: Theme.spacing.lg,
  },
  headerTitle: {
    fontSize: Theme.fontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Theme.spacing.sm,
  },
  headerSubtitle: {
    fontSize: Theme.fontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  form: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadow.md,
  },
});
