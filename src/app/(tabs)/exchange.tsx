import { View, StyleSheet, FlatList, LayoutChangeEvent, Platform } from 'react-native'
import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { useState, useEffect, useCallback } from 'react'
import { BannerAd, TestIds } from 'react-native-google-mobile-ads'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { getTrackingPermissionsAsync } from 'expo-tracking-transparency'

import { db, auth } from '../../config'
import ExchangeItem from '../../componets/ExchangeItem'
import PointBox from '../../componets/PointBox'
import { type RewardItem } from '../../types/rewardItem'
import { type UserData } from '../../types/userData'
import { useFocusEffect } from 'expo-router'

const adBannerUnitId = __DEV__ ? TestIds.BANNER :
  Platform.OS === 'ios'
  ? 'ca-app-pub-3277177834083128/1598695079' // iOSのバナー広告ユニットID
  : 'ca-app-pub-3277177834083128/6341969456' // Androidのバナー広告ユニットID

const Exchange = (): React.JSX.Element => {
  const [trackingStatus, setTrackingStatus] = useState<{status: string}>({ status: 'unavailable' })
  const insets = useSafeAreaInsets()
  const [adSize, setAdSize] =
    useState<{width: number, height: number}>({width: 320, height: 100})
  const [rewardItems, setRewardItems] = useState<RewardItem[]>([])
  const [userData, setUserData] = useState<UserData>({
    birthday: null,
    breed: '',
    calorieCount: 0,
    dailyCount: 5,
    dailyStepRewardCount: 0,
    dailyStepRewardDoneCount: 0,
    email: '',
    inviteCode: '',
    invitedBy: '',
    lastLogin: null,
    name: '',
    point: 0,
    profilePicture: '',
    sex: '',
    stepCount: 0,
    totalLoginCount: 0,
    isStepShare: false,
    isLoginBonus: false,
    personName: '',
    phoneNumber: '',
    address: '',
    postalCode: ''
  })
  const onAdContainerLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout
    setAdSize({ width, height })
  }
  useFocusEffect(
    useCallback(() => {
      let isActive = true
      const fetchUserData = async () => {
        if (auth.currentUser === null) return
        const ref = doc(db, 'users', auth.currentUser.uid)
        const docSnap = await getDoc(ref)
        if (docSnap.exists() && isActive) {
          const userData = docSnap.data() as UserData
          setUserData(userData)
        }
      }
      fetchUserData()
      return () => {
        isActive = false
      }
    }, [])
  )
  useEffect(() => {
    const fetchTrackingStatus = async () => {
      const status = await getTrackingPermissionsAsync()
      setTrackingStatus(status)
    }
    fetchTrackingStatus()
  }, [])
  useEffect(() => {
    const fetchRewardItems = async () => {
      const ref = collection(db, 'rewardItems')
      const snapshot = await getDocs(ref)
      const remoteRewardItems: RewardItem[] = []
      snapshot.forEach((doc) => {
        const { name, description, requirePoint, image } = doc.data()
        remoteRewardItems.push({
          id: doc.id,
          name,
          description,
          requirePoint,
          image
        })
      })
      setRewardItems(remoteRewardItems)
    }
    fetchRewardItems()
  }, [])
  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <PointBox point={userData.point} />
      <FlatList
        data={rewardItems}
        renderItem={({ item }) => <ExchangeItem rewardItem={item} />}
        style={styles.itemContainer}
      />
      <View style={styles.bottomBannerContainer} onLayout={onAdContainerLayout}>
        <BannerAd
          unitId={adBannerUnitId}
          size={`${Math.round(adSize.width)}x${Math.round(adSize.height)}`}
          requestOptions={{
            requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted'
          }}
          onAdFailedToLoad={(error) => {
            console.log('Ad load failed:', JSON.stringify(error, null, 2))
          }}
        />
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  itemContainer: {
    paddingHorizontal: 32,
    marginBottom: 60
  },
  bottomBannerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  }
})

export default Exchange
