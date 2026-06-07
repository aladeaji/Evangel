import React, { useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useConverts } from '@/context/ConvertsContext';
import { ConvertCard } from '@/components/ConvertCard';
import { EmptyState } from '@/components/EmptyState';
import { Colors } from '@/constants/colors';
import { Theme } from '@/constants/theme';
import { FollowUpStatus } from '@/types/convert';

type FilterType = 'all' | FollowUpStatus;

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'contacted', label: 'Contacted' },
];

export default function ConvertsScreen() {
  const router = useRouter();
  const { converts, loading, updateStatus, deleteConvert, refresh } = useConverts();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    return converts.filter((c) => {
      const matchesFilter = filter === 'all' || c.status === filter;
      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.phone.includes(query) ||
        c.followUpLeader.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [converts, filter, search]);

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
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, phone, or leader..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <Ionicons
            name="close-circle"
            size={20}
            color={Colors.textMuted}
            onPress={() => setSearch('')}
          />
        )}
      </View>

      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.filterChip, filter === f.key && styles.filterChipActive]}
            onPress={() => setFilter(f.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.filterText, filter === f.key && styles.filterTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          filtered.length === 0 && styles.listEmpty,
        ]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
        }
        renderItem={({ item }) => (
          <ConvertCard
            convert={item}
            onPress={() => router.push(`/convert/${item.id}`)}
            onStatusToggle={() =>
              updateStatus(item.id, item.status === 'pending' ? 'contacted' : 'pending')
            }
            onDelete={() => deleteConvert(item.id)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon={converts.length === 0 ? 'people-outline' : 'search-outline'}
            title={converts.length === 0 ? 'No Converts Yet' : 'No Results Found'}
            description={
              converts.length === 0
                ? 'Start registering new converts to begin tracking follow-up activities.'
                : 'Try adjusting your search or filter criteria.'
            }
            actionLabel={converts.length === 0 ? 'Add First Convert' : undefined}
            onAction={converts.length === 0 ? () => router.push('/(tabs)/add') : undefined}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    margin: Theme.spacing.lg,
    marginBottom: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Theme.spacing.md,
    fontSize: Theme.fontSize.md,
    color: Colors.text,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: Theme.fontSize.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.white,
  },
  list: {
    padding: Theme.spacing.lg,
    paddingTop: Theme.spacing.sm,
  },
  listEmpty: {
    flexGrow: 1,
  },
});
