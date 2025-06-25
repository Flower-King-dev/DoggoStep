import { Redirect, router } from "expo-router"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect } from "react"
import MobileAds from "react-native-google-mobile-ads"

import { auth } from "../config"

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


  return <Redirect href="auth/login" />
}

export default Index
