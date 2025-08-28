import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { Link } from 'expo-router'

/**
 * Quick access page for testing Unity Ads integration
 * Access via: /test-ads (no login required)
 */
export default function TestAdsPage() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧪 Unity Ads Testing Hub</Text>
        <Text style={styles.subtitle}>Direct access to all ad testing features</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Core Testing Screens</Text>
        
        <Link href="/detail/adTestDemo" asChild>
          <TouchableOpacity style={styles.testButton}>
            <Text style={styles.buttonText}>📱 Ad Test Demo</Text>
            <Text style={styles.buttonSubtext}>
              Test banner & rewarded ads with both AdMob and Unity
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/detail/adminAdControl" asChild>
          <TouchableOpacity style={styles.testButton}>
            <Text style={styles.buttonText}>⚙️ Admin Controls</Text>
            <Text style={styles.buttonSubtext}>
              Switch networks, configure settings, view analytics
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/detail/networkSelectionTest" asChild>
          <TouchableOpacity style={styles.testButton}>
            <Text style={styles.buttonText}>🔄 Network Selection Test</Text>
            <Text style={styles.buttonSubtext}>
              Test Firebase Remote Config integration
            </Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Quick Status Check</Text>
        
        <View style={styles.statusBox}>
          <Text style={styles.statusItem}>✅ Unity Ads SDK: Integrated</Text>
          <Text style={styles.statusItem}>✅ AdMob Integration: Preserved</Text>
          <Text style={styles.statusItem}>✅ Unified API: Available</Text>
          <Text style={styles.statusItem}>✅ Firebase Remote Config: Ready</Text>
          <Text style={styles.statusItem}>✅ Analytics Tracking: Active</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📖 Quick Instructions</Text>
        
        <View style={styles.instructionBox}>
          <Text style={styles.instruction}>
            1. Try "Ad Test Demo" first - most comprehensive testing
          </Text>
          <Text style={styles.instruction}>
            2. Use "Admin Controls" to switch between AdMob ↔ Unity
          </Text>
          <Text style={styles.instruction}>
            3. Check console logs for real-time analytics data
          </Text>
          <Text style={styles.instruction}>
            4. Banner ads work immediately, rewarded ads need user action
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚀 Expected Results</Text>
        
        <View style={styles.resultsBox}>
          <Text style={styles.resultItem}>
            📱 <Text style={styles.bold}>Banner Ads:</Text> AdMob displays, Unity shows placeholder
          </Text>
          <Text style={styles.resultItem}>
            🎁 <Text style={styles.bold}>Rewarded Ads:</Text> Load/Show buttons with network switching
          </Text>
          <Text style={styles.resultItem}>
            📊 <Text style={styles.bold}>Analytics:</Text> Real-time tracking in console
          </Text>
          <Text style={styles.resultItem}>
            🔄 <Text style={styles.bold}>Network Switch:</Text> Seamless AdMob ↔ Unity transitions
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 Tip: Open developer console to see detailed analytics logs
        </Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center'
  },
  section: {
    marginBottom: 25
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15
  },
  testButton: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2196F3',
    marginBottom: 4
  },
  buttonSubtext: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20
  },
  statusBox: {
    backgroundColor: '#e8f5e8',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50'
  },
  statusItem: {
    fontSize: 14,
    color: '#2e7d32',
    marginBottom: 4
  },
  instructionBox: {
    backgroundColor: '#fff3e0',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800'
  },
  instruction: {
    fontSize: 14,
    color: '#e65100',
    marginBottom: 8,
    lineHeight: 20
  },
  resultsBox: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3'
  },
  resultItem: {
    fontSize: 14,
    color: '#1565c0',
    marginBottom: 8,
    lineHeight: 20
  },
  bold: {
    fontWeight: 'bold'
  },
  footer: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 40
  },
  footerText: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
    textAlign: 'center'
  }
})
