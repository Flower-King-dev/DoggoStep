import { View, StyleSheet, FlatList } from 'react-native'
import { collection, onSnapshot, query, doc } from 'firebase/firestore'
import { useState, useEffect } from 'react'

import { db, auth } from '../../config'
import ExchangeItem from '../../componets/ExchangeItem'
import PointBox from '../../componets/PointBox'
import { type RewardItem } from '../../types/rewardItem'
import { type UserData } from '../../types/userData'

const Exchange = (): React.JSX.Element => {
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
  useEffect(() => {
    if (auth.currentUser === null) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    const unsubscribe = onSnapshot(ref, (docSnap) => {
      if (docSnap.exists()) {
      const userData = docSnap.data() as UserData
      setUserData(userData)
      }
    })
    return unsubscribe
  }, [])
  useEffect(() => {
    const ref = collection(db, 'rewardItems')
    const q = query(ref)
    const unsubscribe = onSnapshot(q, (snapshot) => {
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
    })
    return unsubscribe
  }, [])
  return (
    <View style={styles.container}>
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
