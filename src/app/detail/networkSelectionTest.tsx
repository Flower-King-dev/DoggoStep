import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import AdNetworkManager from '../../services/AdNetworkManager'

/**
 * Simple test component to demonstrate Firebase Remote Config
 * dynamic ad network selection on app startup
 */
const NetworkSelectionTest = () => {
  const [currentNetwork, setCurrentNetwork] = useState<'admob' | 'unity'>('admob')
  const [isLoading, setIsLoading] = useState(true)
  const [initStatus, setInitStatus] = useState<string>('Initializing...')

  useEffect(() => {
    testNetworkSelection()
  }, [])

  const testNetworkSelection = async () => {
    try {
      setInitStatus('🔄 Loading Firebase Remote Config...')
      
      // Get the manager (this triggers the startup sequence)
      const manager = AdNetworkManager.getInstance()
      
      if (!manager.isReady()) {
        setInitStatus('🔧 Initializing AdNetworkManager...')
        await manager.initialize() // This loads Remote Config automatically!
      }
      
      // Get the selected network
      const selectedNetwork = manager.getCurrentNetwork()
      setCurrentNetwork(selectedNetwork)
      
      setInitStatus(`✅ Initialized with ${selectedNetwork.toUpperCase()}`)
      setIsLoading(false)
      
      // Show result
      Alert.alert(
        '🎯 Network Selection Test',
        `Firebase Remote Config loaded!\n\nSelected Network: ${selectedNetwork.toUpperCase()}\n\nThis was determined automatically on app startup based on the 'ad_network' parameter in Firebase Remote Config.`
      )
      
    } catch (error) {
      setInitStatus('❌ Initialization failed')
      setIsLoading(false)
      console.error('Network selection test failed:', error)
    }
  }

  const refreshFromRemoteConfig = async () => {
    try {
      setIsLoading(true)
      setInitStatus('🔄 Refreshing Remote Config...')
      
      const manager = AdNetworkManager.getInstance()
      await manager.refreshRemoteConfig()
      
      const newNetwork = manager.getCurrentNetwork()
      setCurrentNetwork(newNetwork)
      setInitStatus(`✅ Refreshed - now using ${newNetwork.toUpperCase()}`)
      setIsLoading(false)
      
      Alert.alert(
        '🔄 Config Refreshed',
        `Remote Config refreshed!\n\nCurrent Network: ${newNetwork.toUpperCase()}`
      )
    } catch (error) {
      setInitStatus('❌ Refresh failed')
      setIsLoading(false)
    }
  }

  const checkRemoteConfigValue = async () => {
    try {
      const remoteConfig = require('@react-native-firebase/remote-config').default
      const configValue = remoteConfig().getValue('ad_network').asString()
      const manager = AdNetworkManager.getInstance()
      const managerNetwork = manager.getCurrentNetwork()
      
      Alert.alert(
        '🔍 Remote Config Check',
        `Firebase Parameter 'ad_network': "${configValue}"\n\nManager Current Network: "${managerNetwork}"\n\nMatch: ${configValue === managerNetwork ? '✅' : '❌'}`
      )
    } catch (error) {
      Alert.alert('Error', 'Failed to check Remote Config')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Network Selection Test</Text>
      
      <View style={styles.statusCard}>
        <Text style={styles.statusText}>{initStatus}</Text>
        <Text style={styles.networkText}>
          Current Network: <Text style={styles.highlight}>{currentNetwork.toUpperCase()}</Text>
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>How It Works:</Text>
        <Text style={styles.infoText}>
          1. App starts and initializes AdNetworkManager{'\n'}
          2. AdNetworkManager loads Firebase Remote Config{'\n'}
          3. Gets 'ad_network' parameter value{'\n'}
          4. Dynamically selects AdMob or Unity{'\n'}
          5. Initializes the selected network
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={refreshFromRemoteConfig}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          🔄 Refresh Remote Config
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]} 
        onPress={checkRemoteConfigValue}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          🔍 Check Config Value
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.testButton]} 
        onPress={testNetworkSelection}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          🧪 Re-run Test
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333'
  },
  statusCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10
  },
  networkText: {
    fontSize: 18,
    color: '#333'
  },
  highlight: {
    fontWeight: 'bold',
    color: '#2196F3'
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center'
  },
  secondaryButton: {
    backgroundColor: '#FF9800'
  },
  testButton: {
    backgroundColor: '#4CAF50'
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  }
})

export default NetworkSelectionTest
