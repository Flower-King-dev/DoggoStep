import { View, StyleSheet } from "react-native"
import { router } from "expo-router"
import { useState, useEffect } from "react"
import { doc, onSnapshot } from "firebase/firestore"

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"

const Reward = (): React.JSX.Element => {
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
    totalLoginCount: 0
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
  return (
    <View style={styles.container}>
      <Header
        title='DoggoStep'
        rightText={`${userData.point.toLocaleString()} P`}
        isRightText
        isLeftText={false}
        onPress={() => router.push('/(tabs)/exchange')}
      />
      <View style={styles.listContainer}>
        <RewardItem
          text={`累計ログイン : ${userData.totalLoginCount}日`}
          desc={`累計${userData.totalLoginCount}日ログイン中`}
          buttonLabel='GET'
        />
        <RewardItem
          text='CM視聴'
          desc={`あと${userData.dailyCount}回`}
          buttonLabel='GET'
        />
        <RewardItem
          text={`今日の歩数 : ${userData.stepCount.toLocaleString()}歩`}
          desc={`あと${userData.dailyStepRewardCount - userData.dailyStepRewardDoneCount}回`}
          buttonLabel='GET'
        />
        <RewardItem
          text='今日の歩数をシェアする'
          desc='X（旧Twitter）でシェアするとポイントGET'
          buttonLabel='GET'
        />
        <InviteItem inviteCode={userData.inviteCode} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  listContainer: {
    paddingHorizontal: 20
  }
})

export default Reward
