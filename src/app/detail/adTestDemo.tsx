import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Platform,
  Switch
} from 'react-native'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import Header from '../../componets/Header'
import CommonButton from '../../componets/CommonButton'
import UniversalBannerAd from '../../components/UniversalBannerAd'
import AdNetworkManager from '../../services/AdNetworkManager'
import { useUniversalRewardedAd } from '../../hooks/useUniversalRewardedAd'

/**
 * Ad Test Demo Screen
 * 
 * This screen demonstrates the unified ad system working with both
 * AdMob and Unity Ads networks. It shows:
 * 
 * 1. Network switching capabilities
 * 2. Banner ads (AdMob only - Unity has limited banner support)
 * 3. Rewarded ads (both networks)
 * 4. Real-time network status
 * 5. Common API usage patterns
 */
const AdTestDemo = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [currentNetwork, setCurrentNetwork] = useState<'admob' | 'unity'>('admob')
  const [isManagerReady, setIsManagerReady] = useState(false)
  const [rewardCount, setRewardCount] = useState(0)
  const [bannerKey, setBannerKey] = useState(0) // Force banner re-render

  // Universal rewarded ad hook - works with both networks
  const { 
    isLoaded: isRewardedLoaded, 
    showAd: showRewardedAd, 
    currentNetwork: adHookNetwork 
  } = useUniversalRewardedAd({
    onEarnedReward: (reward) => {
      setRewardCount(prev => prev + reward.amount)
      Alert.alert(
        '🎉 Reward Earned!', 
        `You earned ${reward.amount} points from ${currentNetwork}!\n\nTotal rewards: ${rewardCount + reward.amount}`
      )
    },
    onFailedToLoad: (error) => {
      console.error('Rewarded ad failed to load:', error)
      Alert.alert(
        '❌ Ad Load Failed', 
        `Failed to load rewarded ad from ${currentNetwork}`
      )
    },
    autoLoad: true
  })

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
        Alert.alert('Initialization Error', 'Failed to initialize ad system')
      }
    }

    initializeManager()
  }, [])

  const switchNetwork = async (targetNetwork: 'admob' | 'unity') => {
    try {
      const manager = AdNetworkManager.getInstance()
      await manager.switchNetwork(targetNetwork)
      setCurrentNetwork(targetNetwork)
      setBannerKey(prev => prev + 1) // Force banner re-render
      
      Alert.alert(
        '✅ Network Switched',
        `Successfully switched to ${targetNetwork.toUpperCase()}`
      )
    } catch (error) {
      console.error('Failed to switch network:', error)
      Alert.alert(
        '❌ Switch Failed',
        `Failed to switch to ${targetNetwork.toUpperCase()}`
      )
    }
  }

  const testRewardedAd = async () => {
    if (!isRewardedLoaded) {
      Alert.alert(
        '⏳ Ad Not Ready',
        `Rewarded ad is still loading for ${currentNetwork.toUpperCase()}`
      )
      return
    }

    try {
      await showRewardedAd()
    } catch (error) {
      console.error('Failed to show rewarded ad:', error)
      Alert.alert(
        '❌ Ad Show Failed',
        `Failed to show rewarded ad from ${currentNetwork.toUpperCase()}`
      )
    }
  }

  const NetworkStatusCard = ({ network }: { network: 'admob' | 'unity' }) => {
    const isActive = currentNetwork === network
    const displayName = network.toUpperCase()
    
    return (
      <View style={[
        styles.networkCard,
        isActive && styles.activeNetworkCard
      ]}>
        <View style={styles.networkHeader}>
          <Text style={[
            styles.networkTitle,
            isActive && styles.activeNetworkTitle
          ]}>
            {displayName}
          </Text>
          <View style={[
            styles.statusIndicator,
            { backgroundColor: isActive ? '#4CAF50' : '#9E9E9E' }
          ]} />
        </View>
        
        <Text style={styles.networkStatus}>
          {isActive ? '🟢 Active' : '⚪ Inactive'}
        </Text>
        
        <Text style={styles.networkFeatures}>
          {network === 'admob' 
            ? '• Banner Ads ✅\n• Rewarded Ads ✅\n• High Fill Rate' 
            : '• Banner Ads ⚠️\n• Rewarded Ads ✅\n• Alternative Revenue'
          }
        </Text>

        <TouchableOpacity
          style={[
            styles.switchButton,
            isActive && styles.activeSwitchButton
          ]}
          onPress={() => switchNetwork(network)}
          disabled={isActive}
        >
          <Text style={[
            styles.switchButtonText,
            isActive && styles.activeSwitchButtonText
          ]}>
            {isActive ? 'Current' : 'Switch To'}
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={[
      styles.container,
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='Ad System Demo'
        isLeftText={true}
        isRightText={false}
        leftText='Back'
        onPress={() => router.back()}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 System Status</Text>
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>
              Manager Ready: {isManagerReady ? '✅' : '⏳'}
            </Text>
            <Text style={styles.statusText}>
              Current Network: <Text style={styles.highlight}>{currentNetwork.toUpperCase()}</Text>
            </Text>
            <Text style={styles.statusText}>
              Rewarded Ad: {isRewardedLoaded ? '✅ Ready' : '⏳ Loading'}
            </Text>
            <Text style={styles.statusText}>
              Total Rewards: <Text style={styles.highlight}>{rewardCount}</Text>
            </Text>
          </View>
        </View>

        {/* Network Switching */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔄 Network Control</Text>
          <View style={styles.networksContainer}>
            <NetworkStatusCard network="admob" />
            <NetworkStatusCard network="unity" />
          </View>
        </View>

        {/* Banner Ad Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📱 Banner Ad Demo</Text>
          <Text style={styles.sectionDescription}>
            Banner ads automatically adapt to the selected network
          </Text>
          <View style={styles.bannerContainer}>
            <UniversalBannerAd
              key={bannerKey}
              size="BANNER"
              onAdLoaded={() => console.log('Banner loaded:', currentNetwork)}
              onAdFailedToLoad={(error) => console.error('Banner failed:', error)}
            />
          </View>
        </View>

        {/* Rewarded Ad Demo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎁 Rewarded Ad Demo</Text>
          <Text style={styles.sectionDescription}>
            Test rewarded ads from the current network
          </Text>
          
          <CommonButton
            label={`Watch Rewarded Ad (${currentNetwork.toUpperCase()})`}
            style={
              !isRewardedLoaded 
                ? StyleSheet.flatten([styles.rewardButton, styles.disabledButton])
                : styles.rewardButton
            }
            onPress={testRewardedAd}
            disabled={!isRewardedLoaded}
          />

          <Text style={styles.adStatusText}>
            Status: {isRewardedLoaded ? '✅ Ready to show' : '⏳ Loading...'}
          </Text>
        </View>

        {/* Code Examples */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💻 Usage Examples</Text>
          
          <View style={styles.codeBlock}>
            <Text style={styles.codeTitle}>Basic Rewarded Ad:</Text>
            <Text style={styles.codeText}>
{`const { isLoaded, showAd } = useUniversalRewardedAd({
  onEarnedReward: (reward) => {
    // Reward user with points
    console.log('Earned:', reward.amount)
  }
})

// Show ad when ready
if (isLoaded) await showAd()`}
            </Text>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeTitle}>Banner Ad:</Text>
            <Text style={styles.codeText}>
{`<UniversalBannerAd 
  size="BANNER"
  onAdLoaded={() => console.log('Loaded')}
/>`}
            </Text>
          </View>

          <View style={styles.codeBlock}>
            <Text style={styles.codeTitle}>Network Switching:</Text>
            <Text style={styles.codeText}>
{`const manager = AdNetworkManager.getInstance()
await manager.switchNetwork('unity') // or 'admob'`}
            </Text>
          </View>
        </View>

        {/* Footer Space */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            🚀 Production-ready ad system with analytics, A/B testing, and Firebase Remote Config integration
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  scrollView: {
    flex: 1
  },
  section: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20
  },
  statusContainer: {
    gap: 8
  },
  statusText: {
    fontSize: 16,
    color: '#333'
  },
  highlight: {
    fontWeight: 'bold',
    color: '#2196F3'
  },
  networksContainer: {
    flexDirection: 'row',
    gap: 12
  },
  networkCard: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA'
  },
  activeNetworkCard: {
    borderColor: '#4CAF50',
    backgroundColor: '#F1F8E9'
  },
  networkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  networkTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  activeNetworkTitle: {
    color: '#2E7D32'
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6
  },
  networkStatus: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8
  },
  networkFeatures: {
    fontSize: 12,
    color: '#888',
    lineHeight: 16,
    marginBottom: 12
  },
  switchButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center'
  },
  activeSwitchButton: {
    backgroundColor: '#4CAF50'
  },
  switchButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600'
  },
  activeSwitchButtonText: {
    color: 'white'
  },
  bannerContainer: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0'
  },
  rewardButton: {
    backgroundColor: '#FF9800',
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 12
  },
  disabledButton: {
    backgroundColor: '#BDBDBD'
  },
  adStatusText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center'
  },
  codeBlock: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3'
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  codeText: {
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    color: '#666',
    lineHeight: 16
  },
  footer: {
    margin: 16,
    padding: 16,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    alignItems: 'center'
  },
  footerText: {
    fontSize: 14,
    color: '#1976D2',
    textAlign: 'center',
    lineHeight: 20
  }
})

export default AdTestDemo
