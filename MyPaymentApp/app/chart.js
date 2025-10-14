import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions, ActivityIndicator, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';
import { useUserStore } from '../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { PieChart } from 'react-native-chart-kit';
import { isThisMonth, isSameMonth, isSameYear, format, subMonths } from 'date-fns';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const screenWidth = Dimensions.get('window').width;

const CATEGORY_COLORS = {
  'Food & Drink': '#16A34A',
  'Shopping': '#2563EB',
  'Transport': '#F59E0B',
  'Transfer': '#9333EA',
  'Other': '#64748B',
};

export default function ChartScreen() {
  const { user } = useAuth();
  const { playClickSound } = useAudioFeedback();
  const [selectedMonth, setSelectedMonth] = useState('this_month');
  const insets = useSafeAreaInsets();

  const monthFilters = useMemo(() => {
    const now = new Date();
    const filters = [
      { key: 'this_month', label: 'This Month' },
      { key: format(subMonths(now, 1), 'yyyy-MM'), label: 'Last Month' },
      { key: format(subMonths(now, 2), 'yyyy-MM'), label: format(subMonths(now, 2), 'MMMM') },
      { key: format(subMonths(now, 3), 'yyyy-MM'), label: format(subMonths(now, 3), 'MMMM') },
      { key: 'all_time', label: 'All Time' },
    ];
    return filters;
  }, []);

  const chartData = useMemo(() => {
    if (!user) return { total: 0, pieData: [] };

    const filteredTransactions = user.transactions.filter(tx => {
      if (tx.type !== 'sent') return false;
      const txDate = new Date(tx.date);
      if (selectedMonth === 'this_month') return isThisMonth(txDate);
      if (selectedMonth === 'all_time') return true;
      const [year, month] = selectedMonth.split('-').map(Number);
      return isSameYear(txDate, year) && txDate.getMonth() === month - 1;
    });

    const byCategory = filteredTransactions.reduce((acc, tx) => {
      const category = tx.category || 'Other';
      acc[category] = (acc[category] || 0) + tx.amount;
      return acc;
    }, {});

    const total = Object.values(byCategory).reduce((sum, amount) => sum + amount, 0);

    const pieData = Object.entries(byCategory)
      .map(([name, population]) => ({
        name,
        population,
        color: CATEGORY_COLORS[name] || CATEGORY_COLORS['Other'],
      }))
      .sort((a, b) => b.population - a.population);

    return { total, pieData };
  }, [user, selectedMonth]);

  const subtitleText = useMemo(() => {
    const filter = monthFilters.find(f => f.key === selectedMonth);
    return filter ? filter.label : 'Spending Report';
  }, [selectedMonth, monthFilters]);

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const chartConfig = {
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  };

  const CustomLegend = () => (
    <View style={styles.legendContainer}>
      {chartData.pieData.map(item => (
        <View key={item.name} style={styles.legendItem}>
          <View style={[styles.legendColorBox, { backgroundColor: item.color }]} />
          <Text style={styles.legendLabel}>{item.name}</Text>
          <Text style={styles.legendValue}>
            {item.population.toLocaleString()} NTD$
          </Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={[styles.mainContent, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
            <Ionicons name="chevron-back" size={40} color={Colors.primary} />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Spending Report</Text>

        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContainer}>
            {monthFilters.map(filter => (
              <TouchableOpacity
                key={filter.key}
                style={[styles.filterButton, selectedMonth === filter.key && styles.filterButtonActive]}
                onPress={() => { playClickSound(); setSelectedMonth(filter.key); }}
              >
                <Text style={[styles.filterText, selectedMonth === filter.key && styles.filterTextActive]}>{filter.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView contentContainerStyle={[styles.scrollContent, chartData.pieData.length === 0 && { flex: 1 }]}>
          <Text style={styles.subtitle}>{subtitleText}'s Expenses</Text>
          {chartData.pieData.length > 0 ? (
            <>
              <PieChart
                data={chartData.pieData}
                width={screenWidth}
                height={220}
                chartConfig={chartConfig}
                accessor={"population"}
                backgroundColor={"transparent"}
                paddingLeft={"15"}
                center={[10, 0]}
                hasLegend={false}
                absolute
              />
              <CustomLegend />
            </>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="bar-chart-outline" size={80} color={Colors.text_secondary} />
              <Text style={styles.emptyText}>No spending data for this period.</Text>
            </View>
          )}
        </ScrollView>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom > 0 ? insets.bottom : 20 }]}>
        <Text style={styles.footerLabel}>Total expense for {subtitleText}</Text>
        <View style={styles.totalContainer}>
          <Text style={styles.totalAmount}>
            <Text style={styles.totalCurrency}>NTD$ </Text>
            {chartData.total.toLocaleString()}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary
  },
  mainContent: {
    flex: 1,
    backgroundColor: Colors.background,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  backButtonText: {
    color: Colors.primary,
    fontSize: 22,
    fontFamily: 'Inter_500Medium',
    marginLeft: -5
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 32,
    color: Colors.primary,
    textAlign: 'center',
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: Colors.text_primary,
  },
  filterTextActive: {
    color: Colors.text_on_dark,
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 20,
    flexGrow: 1,
  },
  subtitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, marginBottom: 20 },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 50
  },
  emptyText: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary, marginTop: 16 },
  legendContainer: {
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  legendColorBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 12,
  },
  legendLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 18,
    color: Colors.text_secondary,
    flex: 1,
  },
  legendValue: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: Colors.text_primary,
  },
  footer: {
    paddingTop: 24,
    paddingHorizontal: 20,
    backgroundColor: Colors.primary,
  },
  footerLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: Colors.text_on_dark,
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 12
  },
  totalContainer: {
    backgroundColor: Colors.highlight,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 8,
  },
  totalAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: 48,
    color: Colors.text_primary,
    textAlign: 'center',
  },
  totalCurrency: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 24,
    color: Colors.text_primary,
    opacity: 0.8,
  },
});