import AsyncStorage from '@react-native-async-storage/async-storage';
import { Convert } from '@/types/convert';

const CONVERTS_KEY = '@evangel/converts';
const ONBOARDING_KEY = '@evangel/onboarding_complete';

export async function loadConverts(): Promise<Convert[]> {
  try {
    const data = await AsyncStorage.getItem(CONVERTS_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load converts:', error);
    return [];
  }
}

export async function saveConverts(converts: Convert[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CONVERTS_KEY, JSON.stringify(converts));
  } catch (error) {
    console.error('Failed to save converts:', error);
    throw new Error('Unable to save data. Please try again.');
  }
}

export async function isOnboardingComplete(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_KEY);
    return value === 'true';
  } catch {
    return false;
  }
}

export async function setOnboardingComplete(): Promise<void> {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  } catch (error) {
    console.error('Failed to save onboarding state:', error);
  }
}
