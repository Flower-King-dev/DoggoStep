import { Platform } from 'react-native'
import remoteConfig from '@react-native-firebase/remote-config'
import { TestIds as AdMobTestIds } from 'react-native-google-mobile-ads'
import AdAnalytics from './AdAnalytics'

export type AdNetwork = 'admob' | 'unity'
export type AdType = 'banner' | 'rewarded' | 'interstitial'

export interface AdConfig {
  network: AdNetwork
  unitIds: {
    ios: {
      banner: string
      rewarded: string
      interstitial: string
    }
    android: {
      banner: string
      rewarded: string
      interstitial: string
    }
  }
}

export interface AdReward {
  amount: number
  type: string
}

export interface AdEventCallbacks {
  onLoaded?: () => void
  onFailedToLoad?: (error: any) => void
  onOpened?: () => void
  onClosed?: () => void
  onEarnedReward?: (reward: AdReward) => void
  onClicked?: () => void
}

class AdNetworkManager {
  private static instance: AdNetworkManager
  private currentNetwork: AdNetwork = 'admob'
  private isInitialized = false
  private analytics: AdAnalytics = AdAnalytics.getInstance()
  private adConfigs: Record<AdNetwork, AdConfig> = {
    admob: {
      network: 'admob',
      unitIds: {
        ios: {
          banner: __DEV__ ? AdMobTestIds.BANNER : 'ca-app-pub-3277177834083128/1598695079',
          rewarded: __DEV__ ? AdMobTestIds.REWARDED : 'ca-app-pub-3277177834083128/7970314699',
          interstitial: __DEV__ ? AdMobTestIds.INTERSTITIAL : 'ca-app-pub-3277177834083128/2345678901'
        },
        android: {
          banner: __DEV__ ? AdMobTestIds.BANNER : 'ca-app-pub-3277177834083128/6341969456',
          rewarded: __DEV__ ? AdMobTestIds.REWARDED : 'ca-app-pub-3277177834083128/6552872384',
          interstitial: __DEV__ ? AdMobTestIds.INTERSTITIAL : 'ca-app-pub-3277177834083128/3456789012'
        }
      }
    },
    unity: {
      network: 'unity',
      unitIds: {
        ios: {
          banner: __DEV__ ? 'banner' : 'Banner_iOS',
          rewarded: __DEV__ ? 'rewardedVideo' : 'Rewarded_iOS',
          interstitial: __DEV__ ? 'video' : 'Doggostep_iOS_Interstitial'
        },
        android: {
          banner: __DEV__ ? 'banner' : 'Banner_Android',
          rewarded: __DEV__ ? 'rewardedVideo' : 'Rewarded_Android',
          interstitial: __DEV__ ? 'video' : 'Doggostep_Android_Interstitial'
        }
      }
    }
  }

  public static getInstance(): AdNetworkManager {
    if (!AdNetworkManager.instance) {
      AdNetworkManager.instance = new AdNetworkManager()
    }
    return AdNetworkManager.instance
  }

  public async initialize(): Promise<void> {
    try {
      // Initialize analytics
      await this.analytics.initialize()
      
      // Check if we're in a native environment
      const isNativeEnvironment = this.isNativeEnvironment()
      
      if (!isNativeEnvironment) {
        console.warn('Running in non-native environment (Expo Go). Some ad features may be limited.')
        this.currentNetwork = 'admob' // Default to AdMob in non-native env
        this.isInitialized = true
        return
      }

      // Initialize Firebase Remote Config
      await this.initializeRemoteConfig()
      
      // Initialize the selected ad network
      await this.initializeAdNetwork()
      
      this.isInitialized = true
      console.log(`AdNetworkManager initialized with ${this.currentNetwork} network`)
    } catch (error) {
      console.error('Failed to initialize AdNetworkManager:', error)
      // Fallback to AdMob if remote config fails
      this.currentNetwork = 'admob'
      await this.initializeAdNetwork()
      this.isInitialized = true
    }
  }

  private isNativeEnvironment(): boolean {
    // Check if running in Expo Go vs native build
    try {
      const Constants = require('expo-constants').default
      return Constants.executionEnvironment !== 'storeClient'
    } catch {
      return true // Assume native if expo-constants not available
    }
  }

  private async initializeRemoteConfig(): Promise<void> {
    try {
      const remoteConfig = require('@react-native-firebase/remote-config').default
      
      // Set default values
      await remoteConfig().setDefaults({
        ad_network: 'admob',
        unity_game_id_ios: __DEV__ ? '4374881' : '5678901', // Replace with your production iOS Game ID
        unity_game_id_android: __DEV__ ? '4374880' : '5678900', // Replace with your production Android Game ID
        unity_test_mode: __DEV__ ? 'true' : 'false',
        ad_network_fallback_enabled: 'true',
        ad_load_timeout_seconds: '30'
      })

      // Fetch remote config with appropriate cache expiration
      const cacheExpiration = __DEV__ ? 0 : 43200 // 0 for dev, 12 hours for production
      await remoteConfig().fetch(cacheExpiration)
      await remoteConfig().activate()

      // Get the selected ad network from remote config
      const selectedNetwork = remoteConfig().getValue('ad_network').asString() as AdNetwork
      this.currentNetwork = selectedNetwork === 'unity' ? 'unity' : 'admob'
      
      console.log(`Remote config loaded. Selected network: ${this.currentNetwork}`)
    } catch (error) {
      console.warn('Remote config initialization failed, using defaults:', error)
      this.currentNetwork = 'admob'
    }
  }

  private async initializeAdNetwork(): Promise<void> {
    try {
      if (this.currentNetwork === 'admob') {
        await this.initializeAdMob()
      } else {
        await this.initializeUnityAds()
      }
    } catch (error) {
      console.error(`Failed to initialize ${this.currentNetwork}:`, error)
      throw error
    }
  }

  private async initializeAdMob(): Promise<void> {
    try {
      const { default: MobileAds } = await import('react-native-google-mobile-ads')
      await MobileAds().initialize()
      console.log('AdMob initialized successfully')
    } catch (error) {
      console.error('Failed to initialize AdMob:', error)
      throw error
    }
  }

  private async initializeUnityAds(): Promise<void> {
    try {
      // Unity Ads initialization is handled per-ad rather than globally in this package
      console.log('Unity Ads will be initialized per ad instance')
    } catch (error) {
      console.error('Failed to initialize Unity Ads:', error)
      throw error
    }
  }

  public getUnityGameId(): string {
    try {
      const remoteConfig = require('@react-native-firebase/remote-config').default
      return Platform.OS === 'ios' 
        ? remoteConfig().getValue('unity_game_id_ios').asString()
        : remoteConfig().getValue('unity_game_id_android').asString()
    } catch {
      // Fallback to local config if remote config unavailable
      return Platform.OS === 'ios' 
        ? (__DEV__ ? '4374881' : '5678901')
        : (__DEV__ ? '4374880' : '5678900')
    }
  }

  public getUnityTestMode(): boolean {
    try {
      const remoteConfig = require('@react-native-firebase/remote-config').default
      return remoteConfig().getValue('unity_test_mode').asString() === 'true'
    } catch {
      return __DEV__ // Default to test mode in development
    }
  }

  public async refreshRemoteConfig(): Promise<void> {
    try {
      if (!this.isNativeEnvironment()) {
        console.warn('Remote config refresh not available in non-native environment')
        return
      }

      const remoteConfig = require('@react-native-firebase/remote-config').default
      await remoteConfig().fetch(0) // Force fetch
      await remoteConfig().activate()
      
      const newNetwork = remoteConfig().getValue('ad_network').asString() as AdNetwork
      if (newNetwork !== this.currentNetwork && (newNetwork === 'admob' || newNetwork === 'unity')) {
        await this.switchNetwork(newNetwork)
      }
    } catch (error) {
      console.error('Failed to refresh remote config:', error)
    }
  }

  // Production health check
  public getHealthStatus(): {
    isInitialized: boolean
    currentNetwork: AdNetwork
    isNativeEnvironment: boolean
    lastError?: string
  } {
    return {
      isInitialized: this.isInitialized,
      currentNetwork: this.currentNetwork,
      isNativeEnvironment: this.isNativeEnvironment()
    }
  }

  public getCurrentNetwork(): AdNetwork {
    return this.currentNetwork
  }

  public getAdUnitId(adType: AdType): string {
    const config = this.adConfigs[this.currentNetwork]
    const platform = Platform.OS as 'ios' | 'android'
    return config.unitIds[platform][adType]
  }

  public async switchNetwork(network: AdNetwork): Promise<void> {
    if (this.currentNetwork === network) {
      return
    }

    this.currentNetwork = network
    await this.initializeAdNetwork()
    console.log(`Switched to ${network} ad network`)
  }

  public isReady(): boolean {
    return this.isInitialized
  }

  // Analytics tracking methods
  public async trackAdLoaded(adType: AdType, placementId?: string): Promise<void> {
    await this.analytics.trackAdEvent({
      network: this.currentNetwork,
      adType,
      event: 'loaded',
      placementId
    })
  }

  public async trackAdShown(adType: AdType, placementId?: string): Promise<void> {
    await this.analytics.trackAdEvent({
      network: this.currentNetwork,
      adType,
      event: 'shown',
      placementId
    })
  }

  public async trackAdClicked(adType: AdType, placementId?: string): Promise<void> {
    await this.analytics.trackAdEvent({
      network: this.currentNetwork,
      adType,
      event: 'clicked',
      placementId
    })
  }

  public async trackAdFailed(adType: AdType, errorMessage: string, placementId?: string): Promise<void> {
    await this.analytics.trackAdEvent({
      network: this.currentNetwork,
      adType,
      event: 'failed',
      errorMessage,
      placementId
    })
  }

  public async trackRewardEarned(revenue?: number, placementId?: string): Promise<void> {
    await this.analytics.trackAdEvent({
      network: this.currentNetwork,
      adType: 'rewarded',
      event: 'earned_reward',
      revenue,
      placementId
    })
  }

  public getAnalytics(): AdAnalytics {
    return this.analytics
  }
}

export default AdNetworkManager
