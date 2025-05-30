import { View, StyleSheet } from "react-native"
import { router } from "expo-router"
import { useState, useEffect } from "react"
import { doc, onSnapshot, updateDoc, increment } from "firebase/firestore"
import * as Linking from "expo-linking"

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"
import RewardModal from "../../componets/RewardModal"

const handleSharePress = async(
  steps: number,
  setShowModal: (value: boolean) => void,
  setPoint: (value: number) => void
): Promise<void> => {
  const tweetText = encodeURIComponent(`今日の DoggoStep 🐶🚶‍♂️${'\n'}一緒に歩いた歩数は…なんと ${steps}歩！！${'\n'}${'\n'}毎日の散歩でポイントもらえるアプリで記録中🎁${'\n'}▼アプリはこちら${'\n'}{app_link}${'\n'}${'\n'}#犬の散歩 #愛犬との暮らし #犬活 #歩数記録`)
    const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`
    await Linking.openURL(tweetUrl)
  if (auth.currentUser) {
    const userRef = doc(db, "users", auth.currentUser.uid)
    updateDoc(userRef, {
      point: increment(15),
      isStepShare: true
    })
  }
  setPoint(15)
  setShowModal(true)
}



const Reward = (): React.JSX.Element => {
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
          text={`累計ログイン日数 : ${userData.totalLoginCount}日`}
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
          desc='XでシェアするとポイントGET'
          buttonLabel={userData.isStepShare ? '取得済' : 'GET'}
          style={{ opacity: userData.isStepShare ? 0.5 : 1 }}
          onPress={() => handleSharePress(userData.stepCount, setShowModal, setPoint)}
          disabled={userData.isStepShare}
        />
        <InviteItem inviteCode={userData.inviteCode} />
      </View>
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
  listContainer: {
    paddingHorizontal: 20
  }
})

export default Reward
