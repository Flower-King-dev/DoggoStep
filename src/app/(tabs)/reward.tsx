import { View, Text, StyleSheet, Modal } from "react-native"
import { router } from "expo-router"
import { useState, useEffect } from "react"
import { doc, onSnapshot, updateDoc, increment } from "firebase/firestore"
import * as Linking from "expo-linking"

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"
import CommonButton from "../../componets/CommonButton"

const handleSharePress = async(steps: number, setShowModal: (value: boolean) => void): Promise<void> => {
  const tweetText = encodeURIComponent(`今日の DoggoStep 🐶🚶‍♂️${'\n'}一緒に歩いた歩数は…なんと ${steps}歩！！${'\n'}${'\n'}毎日の散歩でポイントもらえるアプリで記録中🎁${'\n'}▼アプリはこちら${'\n'}{app_link}${'\n'}${'\n'}#犬の散歩 #愛犬との暮らし #犬活 #歩数記録`)
    const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`
    await Linking.openURL(tweetUrl)
  if (auth.currentUser) {
    const userRef = doc(db, "users", auth.currentUser.uid)
    updateDoc(userRef, {
      point: increment(45),
      isStepShare: true
    })
  }
  setShowModal(true)
}



const Reward = (): React.JSX.Element => {
  const [showModal, setShowModal] = useState(false)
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
    address: ''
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
          onPress={() => handleSharePress(userData.stepCount, setShowModal)}
          disabled={userData.isStepShare}
        />
        <InviteItem inviteCode={userData.inviteCode} />
      </View>
      <Modal
        visible={showModal}
        transparent={true}
        animationType='fade'
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalInner}>
            <View style={styles.textContainer}>
              <Text style={styles.text}>45ポイントGET!</Text>
            </View>
            <View style={styles.adContainer}>
              <Text style={styles.text}>広告を表示</Text>
            </View>
            <View>
              <CommonButton
                label='close'
                style={{
                  width: 104,
                  height: 40,
                  borderRadius: 24,
                  borderColor: '#999',
                  borderWidth: 1,
                  backgroundColor: '#fff'
                }}
                textStyle={{ color: '#555', fontSize: 16 }}
                onPress={() => setShowModal(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  listContainer: {
    paddingHorizontal: 20
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalInner: {
    width: '75%',
    height: 400,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  textContainer: {
    alignItems: 'center'
  },
  text: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold'
  },
  adContainer: {
    width: '100%',
    height: 216,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    marginVertical: 32
  }
})

export default Reward
