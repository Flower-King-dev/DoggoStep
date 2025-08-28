import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { router } from 'expo-router'

/**
 * Quick bypass for testing - no authentication required
 * Access via: /bypass-test
 */
export default function BypassTest() {
  const navigateToAdTest = () => {
    router.push('/simple-ad-test')
  }

  const navigateToAdminControl = () => {
    router.push('/detail/adminAdControl')
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 Quick Unity Ads Test</Text>
      <Text style={styles.subtitle}>No login required - Direct testing access</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={navigateToAdTest}>
          <Text style={styles.buttonText}>🎯 Simple Ad Test</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={navigateToAdminControl}>
          <Text style={styles.buttonText}>⚙️ Admin Controls</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          ✅ Unity Ads Integration Active{'\n'}
          ✅ AdMob Integration Preserved{'\n'}
          ✅ Unified API Ready{'\n'}
          ✅ Analytics Tracking On
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 10,
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center'
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600'
  },
  infoBox: {
    backgroundColor: '#e8f5e8',
    padding: 20,
    borderRadius: 12,
    marginTop: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50'
  },
  infoText: {
    fontSize: 14,
    color: '#2e7d32',
    lineHeight: 22,
    textAlign: 'center'
  }
})
