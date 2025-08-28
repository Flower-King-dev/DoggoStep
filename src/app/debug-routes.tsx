import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { router } from 'expo-router'

export default function RouteDebug() {
  const testRoutes = [
    { name: 'Simple Ad Test', route: '/simple-ad-test' },
    { name: 'Admin Control', route: '/detail/adminAdControl' },
    { name: 'Bypass Test', route: '/bypass-test' },
  ]

  const tryRoute = (route: string, name: string) => {
    try {
      console.log(`Attempting to navigate to: ${route}`)
      router.push(route)
    } catch (error) {
      console.error(`Failed to navigate to ${name}:`, error)
      alert(`Navigation failed for ${name}: ${error}`)
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔧 Route Debug & Test</Text>
        <Text style={styles.subtitle}>Test Unity Ads routes and debug navigation</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Test Routes:</Text>
        
        {testRoutes.map((item, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.routeButton}
            onPress={() => tryRoute(item.route, item.name)}
          >
            <Text style={styles.routeName}>{item.name}</Text>
            <Text style={styles.routePath}>{item.route}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions:</Text>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.primaryButton]}
          onPress={() => {
            console.log('Current route info:', router)
            alert('Check console for route information')
          }}
        >
          <Text style={styles.actionButtonText}>📊 Debug Route Info</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={() => router.back()}
        >
          <Text style={styles.actionButtonText}>⬅️ Go Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>💡 If routes don't work:</Text>
        <Text style={styles.infoText}>
          1. Check console for error messages{'\n'}
          2. Restart Expo server (press Ctrl+C, then npx expo start){'\n'}
          3. Clear cache: npx expo start --clear{'\n'}
          4. Make sure all files have proper default exports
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
    paddingTop: 50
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
  routeButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  routeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
    marginBottom: 4
  },
  routePath: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'monospace'
  },
  actionButton: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center'
  },
  primaryButton: {
    backgroundColor: '#4CAF50'
  },
  secondaryButton: {
    backgroundColor: '#FF9800'
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    marginTop: 20
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565c0',
    marginBottom: 8
  },
  infoText: {
    fontSize: 14,
    color: '#1565c0',
    lineHeight: 20
  }
})
