import { View, StyleSheet, FlatList, Platform } from 'react-native'
import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { useState, useEffect, useCallback } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from '../../config'
import ExchangeItem from '../../componets/ExchangeItem'
import PointBox from '../../componets/PointBox'
import { type RewardItem } from '../../types/rewardItem'
import { type UserData } from '../../types/userData'
import { useFocusEffect } from 'expo-router'

const Exchange = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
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
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  itemContainer: {
    paddingHorizontal: 32
  }
})

export default Exchange
