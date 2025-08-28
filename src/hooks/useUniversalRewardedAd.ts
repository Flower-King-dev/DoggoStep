import { useEffect, useRef, useState, useCallback } from 'react'
import { RewardedAd, RewardedAdEventType, TestIds } from 'react-native-google-mobile-ads'
import { getTrackingPermissionsAsync } from 'expo-tracking-transparency'
import AdNetworkManager, { AdEventCallbacks, AdReward } from '../services/AdNetworkManager'

interface UseUniversalRewardedAdResult {
  isLoaded: boolean
  showAd: () => Promise<void>
  loadAd: () => void
  currentNetwork: 'admob' | 'unity'
}

interface UniversalRewardedAdHookProps extends AdEventCallbacks {
  autoLoad?: boolean
}

export const useUniversalRewardedAd = (props: UniversalRewardedAdHookProps = {}): UseUniversalRewardedAdResult => {
  const {
    onLoaded,
    onFailedToLoad,
    onEarnedReward,
    onOpened,
    onClosed,
    autoLoad = true
  } = props

  const [isLoaded, setIsLoaded] = useState(false)
  const [currentNetwork, setCurrentNetwork] = useState<'admob' | 'unity'>('admob')
  const [trackingStatus, setTrackingStatus] = useState<{status: string}>({ status: 'unavailable' })
  const [isManagerReady, setIsManagerReady] = useState(false)
  
  const admobAdRef = useRef<RewardedAd | null>(null)
  const unityAdLoadedRef = useRef(false)

  useEffect(() => {
    const initializeManager = async () => {
      try {
        const manager = AdNetworkManager.getInstance()
        if (!manager.isReady()) {
          await manager.initialize()
        }
        setCurrentNetwork(manager.getCurrentNetwork())
        setIsManagerReady(true)
      } catch (error) {
        console.error('Failed to initialize ad manager:', error)
        setCurrentNetwork('admob') // Fallback to AdMob
        setIsManagerReady(true)
      }
    }

    const fetchTrackingStatus = async () => {
      const status = await getTrackingPermissionsAsync()
      setTrackingStatus(status)
    }

    initializeManager()
    fetchTrackingStatus()
  }, [])

  const loadAdMobAd = useCallback(() => {
    try {
      if (admobAdRef.current) {
        admobAdRef.current = null
      }

      const manager = AdNetworkManager.getInstance()
      const adUnitId = manager.getAdUnitId('rewarded')

      const rewarded = RewardedAd.createForAdRequest(adUnitId, {
        requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted',
        keywords: ['dog', 'walking', 'health']
      })

      rewarded.addAdEventListener(RewardedAdEventType.LOADED, async () => {
        setIsLoaded(true)
        const manager = AdNetworkManager.getInstance()
        await manager.trackAdLoaded('rewarded', adUnitId)
        onLoaded?.()
      })

      // Note: Using 'error' event for failed to load (check AdMob docs for exact event name)
      rewarded.addAdEventListener('error' as any, async (error: any) => {
        setIsLoaded(false)
        const manager = AdNetworkManager.getInstance()
        await manager.trackAdFailed('rewarded', String(error), adUnitId)
        onFailedToLoad?.(error)
      })

      rewarded.addAdEventListener('opened' as any, async () => {
        const manager = AdNetworkManager.getInstance()
        await manager.trackAdShown('rewarded', adUnitId)
        onOpened?.()
      })

      rewarded.addAdEventListener('closed' as any, () => {
        setIsLoaded(false)
        admobAdRef.current = null
        onClosed?.()
        // Auto-reload for next time
        if (autoLoad) {
          setTimeout(() => loadAdMobAd(), 1000)
        }
      })

      rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, async (reward) => {
        const manager = AdNetworkManager.getInstance()
        await manager.trackRewardEarned(undefined, adUnitId)
        
        const adReward: AdReward = {
          type: reward.type,
          amount: reward.amount
        }
        onEarnedReward?.(adReward)
      })

      rewarded.load()
      admobAdRef.current = rewarded
    } catch (error) {
      console.error('Failed to load AdMob rewarded ad:', error)
      onFailedToLoad?.(error)
    }
  }, [trackingStatus, onLoaded, onFailedToLoad, onOpened, onClosed, onEarnedReward, autoLoad])

  const loadUnityAd = useCallback(async () => {
    try {
      const UnityAds = await import('react-native-unity-ads')
      const manager = AdNetworkManager.getInstance()
      const gameId = manager.getUnityGameId()
      const placementId = manager.getAdUnitId('rewarded')
      const testMode = manager.getUnityTestMode()

      // Initialize Unity Ads if not already done
      await UnityAds.initialize(gameId, testMode, false)
      
      // Load the rewarded ad
      const loaded = await UnityAds.load(placementId)
      
      if (loaded) {
        unityAdLoadedRef.current = true
        setIsLoaded(true)
        await manager.trackAdLoaded('rewarded', placementId)
        onLoaded?.()
      } else {
        setIsLoaded(false)
        await manager.trackAdFailed('rewarded', 'Failed to load Unity rewarded ad', placementId)
        onFailedToLoad?.('Failed to load Unity rewarded ad')
      }
    } catch (error) {
      console.error('Failed to load Unity rewarded ad:', error)
      setIsLoaded(false)
      const manager = AdNetworkManager.getInstance()
      const placementId = manager.getAdUnitId('rewarded')
      await manager.trackAdFailed('rewarded', String(error), placementId)
      onFailedToLoad?.(error)
    }
  }, [onLoaded, onFailedToLoad])

  const loadAd = useCallback(() => {
    if (!isManagerReady) return

    if (currentNetwork === 'admob') {
      loadAdMobAd()
    } else {
      loadUnityAd()
    }
  }, [isManagerReady, currentNetwork, loadAdMobAd, loadUnityAd])

  const showAdMob = useCallback(async () => {
    if (admobAdRef.current && isLoaded) {
      await admobAdRef.current.show()
    } else {
      throw new Error('AdMob rewarded ad not loaded')
    }
  }, [isLoaded])

  const showUnity = useCallback(async () => {
    if (unityAdLoadedRef.current && isLoaded) {
      const UnityAds = await import('react-native-unity-ads')
      const manager = AdNetworkManager.getInstance()
      const placementId = manager.getAdUnitId('rewarded')
      
      try {
        const manager = AdNetworkManager.getInstance()
        await manager.trackAdShown('rewarded', placementId)
        onOpened?.()
        
        const result = await UnityAds.show(placementId)
        
        // Handle Unity Ads result
        if (result === 'finished') {
          await manager.trackRewardEarned(undefined, placementId)
          const reward: AdReward = { amount: 1, type: 'reward' }
          onEarnedReward?.(reward)
        }
        
        // Reset state
        unityAdLoadedRef.current = false
        setIsLoaded(false)
        onClosed?.()
        
        // Auto-reload for next time
        if (autoLoad) {
          setTimeout(() => loadUnityAd(), 1000)
        }
      } catch (error) {
        console.error('Failed to show Unity ad:', error)
        const manager = AdNetworkManager.getInstance()
        await manager.trackAdFailed('rewarded', String(error), placementId)
        throw error
      }
    } else {
      throw new Error('Unity rewarded ad not loaded')
    }
  }, [isLoaded, onOpened, onEarnedReward, onClosed, autoLoad, loadUnityAd])

  const showAd = useCallback(async () => {
    try {
      onOpened?.()
      
      if (currentNetwork === 'admob') {
        await showAdMob()
      } else {
        await showUnity()
      }
    } catch (error) {
      console.error('Failed to show rewarded ad:', error)
      throw error
    }
  }, [currentNetwork, showAdMob, showUnity, onOpened])

  // Auto-load ad when manager is ready
  useEffect(() => {
    if (isManagerReady && autoLoad) {
      loadAd()
    }
  }, [isManagerReady, autoLoad, loadAd])

  return {
    isLoaded,
    showAd,
    loadAd,
    currentNetwork
  }
}

export default useUniversalRewardedAd
