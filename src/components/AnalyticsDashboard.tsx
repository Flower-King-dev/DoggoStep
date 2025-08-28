import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl
} from 'react-native'
import AdAnalytics, { AdPerformanceStats } from '../services/AdAnalytics'
import AdNetworkManager from '../services/AdNetworkManager'

interface AnalyticsDashboardProps {
  style?: any
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ style }) => {
  const [stats, setStats] = useState<AdPerformanceStats | null>(null)
  const [networkComparison, setNetworkComparison] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState<number>(7)

  const analytics = AdAnalytics.getInstance()

  const loadAnalytics = async () => {
    try {
      setLoading(true)
      const [performanceStats, comparison] = await Promise.all([
        analytics.getPerformanceStats(selectedPeriod),
        analytics.getNetworkComparison(selectedPeriod)
      ])
      
      setStats(performanceStats)
      setNetworkComparison(comparison)
    } catch (error) {
      console.error('Failed to load analytics:', error)
      Alert.alert('Error', 'Failed to load analytics data')
    } finally {
      setLoading(false)
    }
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await loadAnalytics()
    setRefreshing(false)
  }

  useEffect(() => {
    loadAnalytics()
  }, [selectedPeriod])

  const clearOldData = async () => {
    Alert.alert(
      'Clear Old Data',
      'This will permanently delete analytics data older than 30 days. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await analytics.clearOldMetrics(30)
              await loadAnalytics()
              Alert.alert('Success', 'Old analytics data cleared')
            } catch (error) {
              Alert.alert('Error', 'Failed to clear old data')
            }
          }
        }
      ]
    )
  }

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  if (loading && !stats) {
    return (
      <View style={[styles.container, style, styles.centered]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading analytics...</Text>
      </View>
    )
  }

  return (
    <ScrollView
      style={[styles.container, style]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Ad Analytics Dashboard</Text>
        
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {[1, 7, 30].map((days) => (
            <TouchableOpacity
              key={days}
              style={[
                styles.periodButton,
                selectedPeriod === days && styles.periodButtonActive
              ]}
              onPress={() => setSelectedPeriod(days)}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === days && styles.periodButtonTextActive
                ]}
              >
                {days === 1 ? '24h' : `${days}d`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {stats && (
        <>
          {/* Overall Performance */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overall Performance</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.totalRequests}</Text>
                <Text style={styles.statLabel}>Ad Requests</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.totalShown}</Text>
                <Text style={styles.statLabel}>Ads Shown</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{formatPercentage(stats.fillRate)}</Text>
                <Text style={styles.statLabel}>Fill Rate</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{formatCurrency(stats.totalRevenue)}</Text>
                <Text style={styles.statLabel}>Revenue</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{formatCurrency(stats.ecpm)}</Text>
                <Text style={styles.statLabel}>eCPM</Text>
              </View>
            </View>
          </View>

          {/* Network Breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Network Performance</Text>
            
            {/* AdMob */}
            <View style={styles.networkCard}>
              <Text style={styles.networkTitle}>AdMob</Text>
              <View style={styles.networkStats}>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>
                    {stats.networkBreakdown.admob.requests}
                  </Text>
                  <Text style={styles.networkStatLabel}>Requests</Text>
                </View>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>
                    {stats.networkBreakdown.admob.shown}
                  </Text>
                  <Text style={styles.networkStatLabel}>Shown</Text>
                </View>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>
                    {formatCurrency(stats.networkBreakdown.admob.revenue)}
                  </Text>
                  <Text style={styles.networkStatLabel}>Revenue</Text>
                </View>
              </View>
            </View>

            {/* Unity */}
            <View style={styles.networkCard}>
              <Text style={styles.networkTitle}>Unity Ads</Text>
              <View style={styles.networkStats}>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>
                    {stats.networkBreakdown.unity.requests}
                  </Text>
                  <Text style={styles.networkStatLabel}>Requests</Text>
                </View>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>
                    {stats.networkBreakdown.unity.shown}
                  </Text>
                  <Text style={styles.networkStatLabel}>Shown</Text>
                </View>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>
                    {formatCurrency(stats.networkBreakdown.unity.revenue)}
                  </Text>
                  <Text style={styles.networkStatLabel}>Revenue</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Network Comparison */}
          {networkComparison && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Network Comparison</Text>
              
              <View style={styles.comparisonCard}>
                <Text style={styles.comparisonTitle}>Fill Rate</Text>
                <View style={styles.comparisonRow}>
                  <Text style={styles.comparisonLabel}>AdMob:</Text>
                  <Text style={styles.comparisonValue}>
                    {formatPercentage(networkComparison.admob.fillRate)}
                  </Text>
                </View>
                <View style={styles.comparisonRow}>
                  <Text style={styles.comparisonLabel}>Unity:</Text>
                  <Text style={styles.comparisonValue}>
                    {formatPercentage(networkComparison.unity.fillRate)}
                  </Text>
                </View>
              </View>

              <View style={styles.comparisonCard}>
                <Text style={styles.comparisonTitle}>eCPM</Text>
                <View style={styles.comparisonRow}>
                  <Text style={styles.comparisonLabel}>AdMob:</Text>
                  <Text style={styles.comparisonValue}>
                    {formatCurrency(networkComparison.admob.ecpm)}
                  </Text>
                </View>
                <View style={styles.comparisonRow}>
                  <Text style={styles.comparisonLabel}>Unity:</Text>
                  <Text style={styles.comparisonValue}>
                    {formatCurrency(networkComparison.unity.ecpm)}
                  </Text>
                </View>
              </View>

              <View style={styles.recommendationCard}>
                <Text style={styles.recommendationTitle}>Recommendation</Text>
                <Text style={styles.recommendationText}>
                  Based on performance data: 
                  <Text style={styles.recommendationValue}>
                    {' '}{networkComparison.recommendation === 'mixed' 
                      ? 'Continue mixed strategy' 
                      : `Prioritize ${networkComparison.recommendation.toUpperCase()}`}
                  </Text>
                </Text>
              </View>
            </View>
          )}

          {/* Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Data Management</Text>
            <TouchableOpacity style={styles.actionButton} onPress={clearOldData}>
              <Text style={styles.actionButtonText}>Clear Old Data (30+ days)</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666'
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 4
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  periodButtonActive: {
    backgroundColor: '#007AFF'
  },
  periodButtonText: {
    fontSize: 14,
    color: '#666'
  },
  periodButtonTextActive: {
    color: '#fff',
    fontWeight: '600'
  },
  section: {
    margin: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  statCard: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center'
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF'
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4
  },
  networkCard: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10
  },
  networkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10
  },
  networkStats: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  networkStat: {
    alignItems: 'center'
  },
  networkStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  networkStatLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2
  },
  comparisonCard: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10
  },
  comparisonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10
  },
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  comparisonLabel: {
    fontSize: 14,
    color: '#666'
  },
  comparisonValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333'
  },
  recommendationCard: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3'
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 5
  },
  recommendationText: {
    fontSize: 14,
    color: '#333'
  },
  recommendationValue: {
    fontWeight: 'bold',
    color: '#1976d2'
  },
  actionButton: {
    backgroundColor: '#ff5722',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center'
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
})

export default AnalyticsDashboard
