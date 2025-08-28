import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Platform } from 'react-native'
import { BannerAd, TestIds } from 'react-native-google-mobile-ads'
import { getTrackingPermissionsAsync } from 'expo-tracking-transparency'
import AdNetworkManager from '../services/AdNetworkManager'
import Constants from 'expo-constants'

interface Props {
  size?: 'BANNER' | 'MEDIUM_RECTANGLE' | 'LARGE_BANNER'
  style?: any
  onAdLoaded?: () => void
  onAdFailedToLoad?: (error: any) => void
}

const UniversalBannerAd: React.FC<Props> = ({ 
  size = 'BANNER', 
  style, 
  onAdLoaded,
  onAdFailedToLoad 
}) => {
  const [trackingStatus, setTrackingStatus] = useState<{status: string}>({ status: 'unavailable' })
  const [currentNetwork, setCurrentNetwork] = useState<'admob' | 'unity'>('admob')
  const [isManagerReady, setIsManagerReady] = useState(false)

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

  if (!isManagerReady) {
    return (
      <View style={[styles.placeholder, style]}>
        <Text style={styles.placeholderText}>Loading Ad...</Text>
      </View>
    )
  }

  // Check if running in Expo Go (native modules unavailable)
  const isExpoGo = Constants.executionEnvironment === 'storeClient'
  
  if (isExpoGo) {
    return (
      <View style={[styles.placeholder, style]}>
        <Text style={styles.placeholderText}>
          📱 {currentNetwork.toUpperCase()} Banner Ad
        </Text>
        <Text style={styles.subtitleText}>
          (Expo Go - requires native build for real ads)
        </Text>
        <Text style={styles.instructionText}>
          Run 'npx expo run:ios' or 'npx expo run:android' to test real ads
        </Text>
      </View>
    )
  }

  if (currentNetwork === 'admob') {
    const manager = AdNetworkManager.getInstance()
    const adUnitId = manager.getAdUnitId('banner')

    return (
      <View style={style}>
        <BannerAd
          unitId={adUnitId}
          size={size}
          requestOptions={{
            requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted'
          }}
          onAdLoaded={async () => {
            const manager = AdNetworkManager.getInstance()
            await manager.trackAdLoaded('banner', adUnitId)
            onAdLoaded?.()
          }}
          onAdFailedToLoad={async (error) => {
            const manager = AdNetworkManager.getInstance()
            await manager.trackAdFailed('banner', String(error), adUnitId)
            onAdFailedToLoad?.(error)
          }}
        />
      </View>
    )
  }

  // Unity Ads Banner (Note: Unity Ads doesn't have native banner support in this package)
  // For production, you might want to use a different Unity Ads package or implement native bridges
  return (
    <View style={[styles.placeholder, style]}>
      <Text style={styles.placeholderText}>Unity Banner Ad</Text>
      <Text style={styles.subtitleText}>(Banner ads not available in Unity Ads)</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 50,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 8,
  },
  placeholderText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
})

export default UniversalBannerAd
