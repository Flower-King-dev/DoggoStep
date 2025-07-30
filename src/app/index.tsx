import { Alert, Linking, Platform } from "react-native"
import { Redirect, router } from "expo-router"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect } from "react"
import MobileAds from "react-native-google-mobile-ads"
import * as Application from 'expo-application'
import { doc, getDoc } from "firebase/firestore"

import { auth, db } from "../config"

const Index = (): React.JSX.Element => {
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user !== null) {
        router.replace("/(tabs)/home")
      }
    })
  }, [])
  useEffect(() => {
    MobileAds().initialize()
      .then(() => {
        console.log("Mobile Ads initialized successfully"
        )
      })
      .catch((error) => {
        console.error("Failed to initialize Mobile Ads:", error)
      })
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


  return <Redirect href="auth/login" />
}

export default Index
