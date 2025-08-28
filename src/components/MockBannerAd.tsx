import * as React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native'

interface Props {
  size?: 'BANNER' | 'MEDIUM_RECTANGLE' | 'LARGE_BANNER'
  style?: any
  network?: 'admob' | 'unity'
  onAdLoaded?: () => void
  onAdFailedToLoad?: (error: Error) => void
}

const MockBannerAd: React.FC<Props> = ({ 
  size = 'BANNER', 
  style, 
  network = 'admob',
  onAdLoaded,
  onAdFailedToLoad 
}) => {
  const height = size === 'BANNER' ? 50 : size === 'LARGE_BANNER' ? 100 : 250

  const handlePress = () => {
    Alert.alert(
      '🎯 Mock Ad Clicked!',
      `This is a ${network.toUpperCase()} ${size} banner ad.\n\nIn a real build, this would show actual ads and generate revenue.`
    )
  }

  // Simulate ad loaded callback
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onAdLoaded?.()
    }, 1000)
    return () => clearTimeout(timer)
  }, [network])

  return (
    <TouchableOpacity 
      style={[styles.container, { height }, style]} 
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <Text style={styles.title}>
          📱 {network.toUpperCase()} {size} Ad
        </Text>
        <Text style={styles.subtitle}>
          Tap to simulate click
        </Text>
        <Text style={styles.note}>
          💡 Real ads require native build
        </Text>
      </View>
      <View style={[styles.indicator, { backgroundColor: network === 'admob' ? '#4285F4' : '#000' }]} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  note: {
    fontSize: 10,
    color: '#999',
    fontStyle: 'italic',
  },
  indicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
})

export default MockBannerAd
