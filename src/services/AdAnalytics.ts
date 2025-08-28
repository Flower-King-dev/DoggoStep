import AsyncStorage from '@react-native-async-storage/async-storage'

export interface AdMetrics {
  network: 'admob' | 'unity'
  adType: 'banner' | 'rewarded' | 'interstitial'
  event: 'loaded' | 'shown' | 'clicked' | 'failed' | 'earned_reward'
  timestamp: number
  revenue?: number
  errorMessage?: string
  placementId?: string
}

export interface AdPerformanceStats {
  totalRequests: number
  totalShown: number
  totalRevenue: number
  fillRate: number
  ctr: number // Click-through rate
  ecpm: number // Effective CPM
  networkBreakdown: {
    admob: {
      requests: number
      shown: number
      revenue: number
    }
    unity: {
      requests: number
      shown: number
      revenue: number
    }
  }
}

class AdAnalytics {
  private static instance: AdAnalytics
  private analytics: any
  private metricsQueue: AdMetrics[] = []
  private isInitialized = false

  public static getInstance(): AdAnalytics {
    if (!AdAnalytics.instance) {
      AdAnalytics.instance = new AdAnalytics()
    }
    return AdAnalytics.instance
  }

  public async initialize(): Promise<void> {
    try {
      // Initialize Firebase Analytics
      const analyticsModule = await import('@react-native-firebase/analytics')
      this.analytics = analyticsModule.default()
      this.isInitialized = true
      
      // Process any queued metrics
      await this.processQueuedMetrics()
      
      console.log('Ad Analytics initialized successfully')
    } catch (error) {
      console.error('Failed to initialize Ad Analytics:', error)
    }
  }

  public async trackAdEvent(metrics: Omit<AdMetrics, 'timestamp'>): Promise<void> {
    const fullMetrics: AdMetrics = {
      ...metrics,
      timestamp: Date.now()
    }

    if (!this.isInitialized) {
      // Queue metrics if not initialized yet
      this.metricsQueue.push(fullMetrics)
      return
    }

    try {
      // Track in Firebase Analytics
      await this.analytics.logEvent('ad_event', {
        ad_network: fullMetrics.network,
        ad_type: fullMetrics.adType,
        event_type: fullMetrics.event,
        placement_id: fullMetrics.placementId,
        revenue: fullMetrics.revenue,
        error_message: fullMetrics.errorMessage
      })

      // Store locally for performance analysis
      await this.storeMetricsLocally(fullMetrics)

      // Log for debugging in development
      if (__DEV__) {
        console.log(`Ad Event: ${fullMetrics.network} ${fullMetrics.adType} ${fullMetrics.event}`, fullMetrics)
      }
    } catch (error) {
      console.error('Failed to track ad event:', error)
    }
  }

  private async processQueuedMetrics(): Promise<void> {
    while (this.metricsQueue.length > 0) {
      const metrics = this.metricsQueue.shift()
      if (metrics) {
        await this.trackAdEvent(metrics)
      }
    }
  }

  private async storeMetricsLocally(metrics: AdMetrics): Promise<void> {
    try {
      const key = `ad_metrics_${new Date(metrics.timestamp).toISOString().split('T')[0]}`
      const existingData = await AsyncStorage.getItem(key)
      const dayMetrics = existingData ? JSON.parse(existingData) : []
      
      dayMetrics.push(metrics)
      
      // Keep only last 100 events per day to avoid storage bloat
      if (dayMetrics.length > 100) {
        dayMetrics.splice(0, dayMetrics.length - 100)
      }
      
      await AsyncStorage.setItem(key, JSON.stringify(dayMetrics))
    } catch (error) {
      console.error('Failed to store metrics locally:', error)
    }
  }

  public async getPerformanceStats(days: number = 7): Promise<AdPerformanceStats> {
    const stats: AdPerformanceStats = {
      totalRequests: 0,
      totalShown: 0,
      totalRevenue: 0,
      fillRate: 0,
      ctr: 0,
      ecpm: 0,
      networkBreakdown: {
        admob: { requests: 0, shown: 0, revenue: 0 },
        unity: { requests: 0, shown: 0, revenue: 0 }
      }
    }

    try {
      const endDate = new Date()
      const startDate = new Date(endDate.getTime() - (days * 24 * 60 * 60 * 1000))

      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const key = `ad_metrics_${d.toISOString().split('T')[0]}`
        const dayData = await AsyncStorage.getItem(key)
        
        if (dayData) {
          const dayMetrics: AdMetrics[] = JSON.parse(dayData)
          
          dayMetrics.forEach(metric => {
            if (metric.event === 'loaded') {
              stats.totalRequests++
              stats.networkBreakdown[metric.network].requests++
            } else if (metric.event === 'shown') {
              stats.totalShown++
              stats.networkBreakdown[metric.network].shown++
            } else if (metric.event === 'earned_reward' && metric.revenue) {
              stats.totalRevenue += metric.revenue
              stats.networkBreakdown[metric.network].revenue += metric.revenue
            }
          })
        }
      }

      // Calculate derived metrics
      stats.fillRate = stats.totalRequests > 0 ? (stats.totalShown / stats.totalRequests) * 100 : 0
      stats.ecpm = stats.totalShown > 0 ? (stats.totalRevenue / stats.totalShown) * 1000 : 0

    } catch (error) {
      console.error('Failed to calculate performance stats:', error)
    }

    return stats
  }

  public async clearOldMetrics(daysToKeep: number = 30): Promise<void> {
    try {
      const cutoffDate = new Date(Date.now() - (daysToKeep * 24 * 60 * 60 * 1000))
      const allKeys = await AsyncStorage.getAllKeys()
      
      const keysToRemove = allKeys.filter(key => {
        if (key.startsWith('ad_metrics_')) {
          const dateStr = key.replace('ad_metrics_', '')
          const keyDate = new Date(dateStr)
          return keyDate < cutoffDate
        }
        return false
      })

      if (keysToRemove.length > 0) {
        await AsyncStorage.multiRemove(keysToRemove)
        console.log(`Cleared ${keysToRemove.length} old ad metrics entries`)
      }
    } catch (error) {
      console.error('Failed to clear old metrics:', error)
    }
  }

  // Network performance comparison
  public async getNetworkComparison(days: number = 7): Promise<{
    admob: { fillRate: number; ecpm: number; revenue: number }
    unity: { fillRate: number; ecpm: number; revenue: number }
    recommendation: 'admob' | 'unity' | 'mixed'
  }> {
    const stats = await this.getPerformanceStats(days)
    
    const admobFillRate = stats.networkBreakdown.admob.requests > 0 
      ? (stats.networkBreakdown.admob.shown / stats.networkBreakdown.admob.requests) * 100 
      : 0
    
    const unityFillRate = stats.networkBreakdown.unity.requests > 0 
      ? (stats.networkBreakdown.unity.shown / stats.networkBreakdown.unity.requests) * 100 
      : 0

    const admobEcpm = stats.networkBreakdown.admob.shown > 0 
      ? (stats.networkBreakdown.admob.revenue / stats.networkBreakdown.admob.shown) * 1000 
      : 0
    
    const unityEcpm = stats.networkBreakdown.unity.shown > 0 
      ? (stats.networkBreakdown.unity.revenue / stats.networkBreakdown.unity.shown) * 1000 
      : 0

    let recommendation: 'admob' | 'unity' | 'mixed' = 'mixed'
    
    if (admobEcpm > unityEcpm * 1.2) {
      recommendation = 'admob'
    } else if (unityEcpm > admobEcpm * 1.2) {
      recommendation = 'unity'
    }

    return {
      admob: {
        fillRate: admobFillRate,
        ecpm: admobEcpm,
        revenue: stats.networkBreakdown.admob.revenue
      },
      unity: {
        fillRate: unityFillRate,
        ecpm: unityEcpm,
        revenue: stats.networkBreakdown.unity.revenue
      },
      recommendation
    }
  }

  // A/B testing support
  public async shouldUseNetwork(userId: string): Promise<'admob' | 'unity'> {
    try {
      // Simple hash-based A/B testing
      const hash = this.simpleHash(userId)
      const percentage = hash % 100
      
      // Default: 70% AdMob, 30% Unity (adjust based on performance)
      return percentage < 70 ? 'admob' : 'unity'
    } catch {
      return 'admob' // Default fallback
    }
  }

  private simpleHash(str: string): number {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32-bit integer
    }
    return Math.abs(hash)
  }
}

export default AdAnalytics
