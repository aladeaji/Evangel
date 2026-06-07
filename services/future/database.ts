/**
 * Future cloud database service placeholder.
 * Ready for Supabase or Firebase Firestore integration.
 *
 * Integration steps:
 * 1. Install database SDK
 * 2. Mirror local Convert interface to cloud schema
 * 3. Implement sync between AsyncStorage and cloud
 */

import { Convert } from '@/types/convert';

export interface DatabaseService {
  fetchConverts(): Promise<Convert[]>;
  createConvert(convert: Convert): Promise<Convert>;
  updateConvert(id: string, updates: Partial<Convert>): Promise<Convert>;
  deleteConvert(id: string): Promise<void>;
  syncLocalToCloud(localConverts: Convert[]): Promise<void>;
}

export const databaseService: DatabaseService = {
  async fetchConverts() {
    throw new Error('Cloud database not configured. Using local storage only.');
  },
  async createConvert(convert) {
    return convert;
  },
  async updateConvert(id, updates) {
    throw new Error('Cloud database not configured.');
  },
  async deleteConvert() {
    throw new Error('Cloud database not configured.');
  },
  async syncLocalToCloud() {
    // No-op until cloud is configured
  },
};
