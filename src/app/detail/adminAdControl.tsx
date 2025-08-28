import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Platform
} from 'react-native'
import { router } from 'expo-router'
import remoteConfig from '@react-native-firebase/remote-config'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import Header from '../../componets/Header'
import CommonButton from '../../componets/CommonButton'
import AdNetworkManager from '../../services/AdNetworkManager'
import AnalyticsDashboard from '../../components/AnalyticsDashboard'

const AdminAdControl = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [currentNetwork, setCurrentNetwork] = useState<'admob' | 'unity'>('admob')
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'controls' | 'analytics'>('controls')
  const [remoteConfigs, setRemoteConfigs] = useState({
    ad_network: 'admob',
    unity_game_id_ios: '4374881',
    unity_game_id_android: '4374880',
    unity_test_mode: 'true'
  })

  useEffect(() => {
    loadCurrentConfig()
  }, [])

  const loadCurrentConfig = async () => {
    try {
      const manager = AdNetworkManager.getInstance()
      if (!manager.isReady()) {
        await manager.initialize()
      }
      setCurrentNetwork(manager.getCurrentNetwork())

      // Load remote config values
      const configs = {
        ad_network: remoteConfig().getValue('ad_network').asString(),
        unity_game_id_ios: remoteConfig().getValue('unity_game_id_ios').asString(),
        unity_game_id_android: remoteConfig().getValue('unity_game_id_android').asString(),
        unity_test_mode: remoteConfig().getValue('unity_test_mode').asString()
      }
      setRemoteConfigs(configs)
    } catch (error) {
      console.error('Failed to load current config:', error)
      Alert.alert('エラー', '設定の読み込みに失敗しました。')
    }
  }

  const switchToAdMob = async () => {
    setIsLoading(true)
    try {
      // In a real implementation, you would update Firebase Remote Config here
      // For now, we'll just switch locally
      const manager = AdNetworkManager.getInstance()
      await manager.switchNetwork('admob')
      setCurrentNetwork('admob')
      Alert.alert('成功', 'AdMobに切り替えました。')
    } catch (error) {
      console.error('Failed to switch to AdMob:', error)
      Alert.alert('エラー', 'AdMobへの切り替えに失敗しました。')
    } finally {
      setIsLoading(false)
    }
  }

  const switchToUnity = async () => {
    setIsLoading(true)
    try {
      // In a real implementation, you would update Firebase Remote Config here
      // For now, we'll just switch locally
      const manager = AdNetworkManager.getInstance()
      await manager.switchNetwork('unity')
      setCurrentNetwork('unity')
      Alert.alert('成功', 'Unity Adsに切り替えました。')
    } catch (error) {
      console.error('Failed to switch to Unity Ads:', error)
      Alert.alert('エラー', 'Unity Adsへの切り替えに失敗しました。')
    } finally {
      setIsLoading(false)
    }
  }

  const refreshRemoteConfig = async () => {
    setIsLoading(true)
    try {
      const manager = AdNetworkManager.getInstance()
      await manager.refreshRemoteConfig()
      await loadCurrentConfig()
      Alert.alert('成功', 'リモート設定を更新しました。')
    } catch (error) {
      console.error('Failed to refresh remote config:', error)
      Alert.alert('エラー', 'リモート設定の更新に失敗しました。')
    } finally {
      setIsLoading(false)
    }
  }

  const testAd = async () => {
    Alert.alert(
      'テスト広告',
      'リワード画面に移動してテスト広告を表示しますか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        { 
          text: 'テスト', 
          onPress: () => router.push('/(tabs)/reward')
        }
      ]
    )
  }

  return (
    <View style={[
      styles.container,
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='広告ネットワーク管理'
        isLeftText={true}
        isRightText={false}
        leftText='戻る'
        onPress={() => router.back()}
      />

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'controls' && styles.activeTab]}
          onPress={() => setActiveTab('controls')}
        >
          <Text style={[styles.tabText, activeTab === 'controls' && styles.activeTabText]}>
            Network Controls
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'analytics' && styles.activeTab]}
          onPress={() => setActiveTab('analytics')}
        >
          <Text style={[styles.tabText, activeTab === 'analytics' && styles.activeTabText]}>
            Analytics
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'controls' ? (
        <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>現在のネットワーク</Text>
          <View style={styles.networkStatus}>
            <Text style={styles.networkText}>
              {currentNetwork === 'admob' ? 'Google AdMob' : 'Unity Ads'}
            </Text>
            <View style={[
              styles.statusIndicator,
              { backgroundColor: currentNetwork === 'admob' ? '#4285f4' : '#ff6b00' }
            ]} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ネットワーク切り替え</Text>
          <View style={styles.buttonRow}>
            <CommonButton
              label='AdMob'
              style={
                currentNetwork === 'admob' 
                  ? { ...styles.networkButton, ...styles.activeButton }
                  : styles.networkButton
              }
              textStyle={
                currentNetwork === 'admob' 
                  ? { ...styles.buttonText, ...styles.activeButtonText }
                  : styles.buttonText
              }
              onPress={switchToAdMob}
              disabled={isLoading || currentNetwork === 'admob'}
            />
            <CommonButton
              label='Unity Ads'
              style={
                currentNetwork === 'unity' 
                  ? { ...styles.networkButton, ...styles.activeButton }
                  : styles.networkButton
              }
              textStyle={
                currentNetwork === 'unity' 
                  ? { ...styles.buttonText, ...styles.activeButtonText }
                  : styles.buttonText
              }
              onPress={switchToUnity}
              disabled={isLoading || currentNetwork === 'unity'}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>設定情報</Text>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>広告ネットワーク:</Text>
            <Text style={styles.configValue}>{remoteConfigs.ad_network}</Text>
          </View>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>Unity Game ID (iOS):</Text>
            <Text style={styles.configValue}>{remoteConfigs.unity_game_id_ios}</Text>
          </View>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>Unity Game ID (Android):</Text>
            <Text style={styles.configValue}>{remoteConfigs.unity_game_id_android}</Text>
          </View>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>Unity テストモード:</Text>
            <Text style={styles.configValue}>{remoteConfigs.unity_test_mode}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>操作</Text>
          <CommonButton
            label='リモート設定を更新'
            style={styles.actionButton}
            onPress={refreshRemoteConfig}
            disabled={isLoading}
          />
          <CommonButton
            label='広告をテスト'
            style={{ ...styles.actionButton, ...styles.testButton }}
            onPress={testAd}
            disabled={isLoading}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>注意事項</Text>
          <Text style={styles.noteText}>
            • ネットワークの切り替えは即座に反映されます{'\n'}
            • 本番環境では Firebase Remote Config を使用してください{'\n'}
            • Unity Ads は事前に Unity Dashboard で設定が必要です{'\n'}
            • テストモードでは実際の収益は発生しません
          </Text>
        </View>
        </ScrollView>
      ) : (
        <AnalyticsDashboard style={styles.content} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  content: {
    flex: 1,
    padding: 16
  },
  section: {
    marginBottom: 24
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333'
  },
  networkStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8
  },
  networkText: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    color: '#333'
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12
  },
  networkButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd'
  },
  activeButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF'
  },
  buttonText: {
    color: '#666'
  },
  activeButtonText: {
    color: '#fff'
  },
  configItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  configLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1
  },
  configValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500'
  },
  actionButton: {
    marginBottom: 12,
    backgroundColor: '#007AFF'
  },
  testButton: {
    backgroundColor: '#ff6b00'
  },
  noteText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 8,
    padding: 4
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: 'center'
  },
  activeTab: {
    backgroundColor: '#007AFF'
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500'
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600'
  }
})

export default AdminAdControl
