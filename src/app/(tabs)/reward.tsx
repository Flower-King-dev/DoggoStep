import { View, StyleSheet, ScrollView, Platform } from "react-native"
import { router } from "expo-router"
import { useState, useEffect } from "react"
import {
  doc, onSnapshot, updateDoc,
  increment, collection, addDoc,
  Timestamp
} from "firebase/firestore"
import * as Linking from "expo-linking"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"
import RewardModal from "../../componets/RewardModal"

const Reward = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [showModal, setShowModal] = useState(false)
  const [point, setPoint] = useState(0)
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


  // 各ボタンのハンドラ
  const handleLoginBonusPress = async () => {
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
        await updateDoc(userRef, {
          isLoginBonus: true,
          point: increment(10)
        })
        await addDoc(pointRef, {
          point: 10,
          createdAt: Timestamp.fromDate(new Date()),
          desc: 'ログインボーナス'
        })
        setPoint(10)
        setShowModal(true)
      }
  }

  const handleStepRewardPress = async () => {
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
        await updateDoc(userRef, {
          dailyStepRewardDoneCount: increment(1),
          point: increment(5)
        })
        await addDoc(pointRef, {
          point: 5,
          createdAt: Timestamp.fromDate(new Date()),
          desc: '歩数報酬'
        })
        setPoint(5)
        setShowModal(true)
      }
  }

  // SNSにシェアしたときの処理
  const handleSharePress = async (
    steps: number,
    setShowModal: (value: boolean) => void,
    setPoint: (value: number) => void
  ): Promise<void> => {
    const tweetText = encodeURIComponent(`今日の DoggoStep 🐶🚶‍♂️${'\n'}一緒に歩いた歩数は…なんと ${steps}歩！！${'\n'}${'\n'}毎日の散歩でポイントもらえるアプリで記録中🎁${'\n'}▼アプリはこちら${'\n'}{app_link}${'\n'}${'\n'}@DoggoStep${'\n'}${'\n'}#犬の散歩 #愛犬との暮らし #犬活 #歩数記録`)
    const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`
    await Linking.openURL(tweetUrl)
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid)
      const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
      await updateDoc(userRef, {
        point: increment(15),
        isStepShare: true
      })
      await addDoc(pointRef, {
        point: 15,
        createdAt: Timestamp.fromDate(new Date()),
        desc: 'SNSシェア報酬'
      })
    }
    setPoint(15)
    setShowModal(true)
  }

  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='DoggoStep'
        rightText={`${userData.point.toLocaleString()} P`}
        isRightText
        isLeftText={false}
        onPress={() => router.push('/detail/pointHistory')}
      />
      <ScrollView style={styles.scroll}>
        <View style={styles.listContainer}>
          <RewardItem
            text={`累計ログイン日数 : ${userData.totalLoginCount}日目`}
            desc={`累計${userData.totalLoginCount}日ログイン中`}
            buttonLabel={userData.isLoginBonus ? '取得済' : 'GET'}
            style={{ opacity: userData.isLoginBonus ? 0.5 : 1 }}
            onPress={handleLoginBonusPress}
            disabled={userData.isLoginBonus}
          />
          <RewardItem
            text={`今日の歩数 : ${userData.stepCount.toLocaleString()}歩`}
            desc={`あと${Math.max(0, Math.min(userData.dailyStepRewardCount - userData.dailyStepRewardDoneCount, 40 - userData.dailyStepRewardDoneCount))}回 (最大40回/日)`}
            buttonLabel={
              userData.dailyStepRewardDoneCount >= 40
                ? '取得済'
                : 'GET'
            }
            style={{
          opacity:
            userData.dailyStepRewardDoneCount >= 40 ||
            userData.dailyStepRewardCount - userData.dailyStepRewardDoneCount <= 0
              ? 0.5
              : 1
            }}
            onPress={handleStepRewardPress}
            disabled={
          userData.dailyStepRewardDoneCount >= 40 ||
          userData.dailyStepRewardCount - userData.dailyStepRewardDoneCount <= 0
            }
          />
          <RewardItem
            text='今日の歩数をシェアする'
            desc='XでシェアするとポイントGET'
            buttonLabel={userData.isStepShare ? '取得済' : `GET`}
            style={{ opacity: userData.isStepShare ? 0.5 : 1 }}
            onPress={() => handleSharePress(userData.stepCount, setShowModal, setPoint)}
            disabled={userData.isStepShare}
          />
          <InviteItem inviteCode={userData.inviteCode} />
        </View>
      </ScrollView>
      <RewardModal
        showModal={showModal}
        setShowModal={setShowModal}
        point={point}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  scroll: {
    flex: 1
  },
  listContainer: {
    paddingHorizontal: 20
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

export default Reward
