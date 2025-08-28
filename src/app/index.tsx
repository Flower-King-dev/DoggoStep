import { Alert, Linking, Platform } from "react-native"
import { Redirect, router } from "expo-router"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect } from "react"
// MobileAds is imported dynamically below to avoid crashing in Expo Go where the
// native module isn't available.
import * as Application from 'expo-application'
import { doc, getDoc } from "firebase/firestore"

import { auth, db } from "../config"

const Index = (): React.JSX.Element => {
  // 🧪 UNITY ADS TESTING MODE
  // Set this to true to skip login and test Unity Ads directly
  const UNITY_ADS_TESTING_MODE = true  // Change to false to return to normal app flow
  const USE_DEBUG_ROUTES = false  // Set to true to use route debugging page
  
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user !== null) {
        router.replace("/(tabs)/home")
      }
    })
  }, [])
  useEffect(() => {
    ;(async () => {
      try {
        // Initialize Ad Network Manager first
        const { default: AdNetworkManager } = await import('../services/AdNetworkManager')
        const adManager = AdNetworkManager.getInstance()
        await adManager.initialize()
        console.log('Ad Network Manager initialized successfully')
        
        // Legacy Mobile Ads initialization (keeping for backward compatibility)
        const MobileAdsModule = (await import('react-native-google-mobile-ads')).default
        await MobileAdsModule().initialize()
        console.log('Mobile Ads initialized successfully')
      } catch (error) {
        // If the native module isn't available (Expo Go), dynamic import will
        // fail or initialization will throw — swallow and log a warning instead
        console.warn('Mobile Ads not available (skipping initialization):', error)
      }
    })()
  }, [])

  // アプリのバージョンチェック
  useEffect(() => {
    const checkAppVersion = async () => {
      try {
        const versionDoc = await getDoc(doc(db, 'appConfig', 'version'))
        if (!versionDoc.exists()) return

        const data = versionDoc.data()
        const latestVersion = Platform.OS === 'ios'
          ? data.latest_ios
          : data.latest_android
        const currentVersion = Application.nativeApplicationVersion || 'unknown'

        if (currentVersion !== latestVersion) {
          Alert.alert(
            'アップデートのお知らせ',
            '新しいバージョンのアプリがあります。アップデートしてください。',
            [
              {
                text: 'アップデート',
                onPress: () => {
                  const url = Platform.OS === 'ios'
                    ? 'https://apps.apple.com/jp/app/doggostep/id6747307229'
                    : 'https://play.google.com/store/apps/details?id=com.smartsiteworks.doggostep'
                  Linking.openURL(url)
                }
              },
              {
                text: '後で',
                style: 'cancel'
              }
            ],
            { cancelable: false }
          )
        }
      } catch (e) {
        // エラー時は何もしないか、必要に応じてログ
        console.log('バージョンチェック失敗:', e)
      }
    }
    checkAppVersion()
  }, [])


  // TEMPORARY BYPASS FOR TESTING UNITY ADS
  // Comment out this line and uncomment the testing redirect below when you want to test Unity Ads
  
  // Check if we're in Unity Ads testing mode
  if (UNITY_ADS_TESTING_MODE) {
    if (USE_DEBUG_ROUTES) {
      return <Redirect href="debug-routes" />
    }
    return <Redirect href="bypass-test" />
  }
  
  return <Redirect href="auth/login" />
  
  // UNITY ADS TESTING - Uncomment this line to skip login and test Unity Ads directly:
  // return <Redirect href="bypass-test" />
}

export default Index
