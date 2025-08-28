import {
  View, StyleSheet, Alert,
  ScrollView, Platform
} from "react-native"
import { router } from "expo-router"
import { useState, useEffect, useRef } from "react"
import {
  doc, onSnapshot, updateDoc,
  increment, collection, addDoc,
  Timestamp
} from "firebase/firestore"
import { getTrackingPermissionsAsync } from "expo-tracking-transparency"

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"
import RewardModal from "../../componets/RewardModal"
import { useUniversalRewardedAd } from "../../hooks/useUniversalRewardedAd"

const Reward = (): React.JSX.Element => {
  const [showModal, setShowModal] = useState(false)
  const [point, setPoint] = useState(0)
  const [trackingStatus, setTrackingStatus] = useState<{status: string}>({ status: 'unavailable' })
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

  const purposeRef = useRef<string>('')

  // Use the universal rewarded ad hook
  const { isLoaded: isAdLoaded, showAd, currentNetwork } = useUniversalRewardedAd({
    onEarnedReward: (reward) => {
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
        const rewardAmount = reward.amount || 1
        const rewardType = reward.type || 'unknown'
        console.log(`Rewarded ad earned: ${rewardAmount} ${rewardType} from ${currentNetwork}`)
        
        let desc = '広告視聴報酬'
        if (purposeRef.current === 'login') {
          desc = 'ログインボーナス'
          updateDoc(userRef, {
            isLoginBonus: true,
            point: increment(rewardAmount)
          })
        } else if (purposeRef.current === 'daily') {
          desc = 'デイリー広告視聴報酬'
          updateDoc(userRef, {
            dailyCount: increment(-1),
            point: increment(rewardAmount)
          })
        } else if (purposeRef.current === 'step') {
          desc = '歩数報酬'
          updateDoc(userRef, {
            dailyStepRewardDoneCount: increment(1),
            point: increment(rewardAmount)
          })
        }
        addDoc(pointRef, {
          point: rewardAmount,
          createdAt: Timestamp.fromDate(new Date()),
          desc
        })
        setPoint(rewardAmount)
        setShowModal(true)
      }
    },
    onFailedToLoad: (error) => {
      console.error('Failed to load rewarded ad:', error)
      Alert.alert('広告の読み込みに失敗しました', 'しばらく時間をおいてから再度お試しください。')
    }
  })

  useEffect(() => {
    const fetchTrackingStatus = async () => {
      const status = await getTrackingPermissionsAsync()
      setTrackingStatus(status)
    }
    fetchTrackingStatus()
  }, [])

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
    if (isAdLoaded) {
      purposeRef.current = 'login'
      try {
        await showAd()
      } catch (error) {
        console.error('Failed to show login bonus ad:', error)
        Alert.alert('広告の表示に失敗しました。')
      }
    } else {
      Alert.alert('広告の読込中です。', `現在のネットワーク: ${currentNetwork}`)
    }
  }

  const handleLoginBonusWithoutAdPress = async (
    setShowModal: (value: boolean) => void,
    setPoint: (value: number) => void
  ) => {
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid)
      const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
      await updateDoc(userRef, {
        point: increment(3),
        isLoginBonus: true
      })
      await addDoc(pointRef, {
        point: 3,
        createdAt: Timestamp.fromDate(new Date()),
        desc: 'ログインボーナス'
      })
    }
    setPoint(3)
    setShowModal(true)
  }

  const handleDailyRewardPress = async () => {
    if (isAdLoaded) {
      purposeRef.current = 'daily'
      try {
        await showAd()
      } catch (error) {
        console.error('Failed to show daily reward ad:', error)
        Alert.alert('広告の表示に失敗しました。')
      }
    } else {
      Alert.alert('広告の読込中です。', `現在のネットワーク: ${currentNetwork}`)
    }
  }

  const handleStepRewardPress = async () => {
    if (isAdLoaded) {
      purposeRef.current = 'step'
      try {
        await showAd()
      } catch (error) {
        console.error('Failed to show step reward ad:', error)
        Alert.alert('広告の表示に失敗しました。')
      }
    } else {
      Alert.alert('広告の読込中です。', `現在のネットワーク: ${currentNetwork}`)
    }
  }

  const handleStepRewardWithoutAdPress = async (
    setShowModal: (value: boolean) => void,
    setPoint: (value: number) => void
  ) => {
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid)
      const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
      await updateDoc(userRef, {
        point: increment(3),
        dailyStepRewardDoneCount: increment(1)
      })
      await addDoc(pointRef, {
        point: 3,
        createdAt: Timestamp.fromDate(new Date()),
        desc: '歩数報酬'
      })
    }
    setPoint(3)
    setShowModal(true)
  }

  // SNSにシェアしてポイントを獲得
  const handleSharePress = async (
    setShowModal: (value: boolean) => void,
    setPoint: (value: number) => void
  ): Promise<void> => {
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid)
      const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
      await updateDoc(userRef, {
        point: increment(250),
        isStepShare: false
      })
      await addDoc(pointRef, {
        point: 250,
        createdAt: Timestamp.fromDate(new Date()),
        desc: 'SNSシェア報酬'
      })
    }
    setPoint(250)
    setShowModal(true)
  }

  return (
    <View style={styles.container}>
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
            onPress={() => {
                Alert.alert(
                'ログインボーナス',
                '広告を視聴して30ポイント、もしくは視聴せずに3ポイントが獲得できます。どうしますか？',
                [
                  { text: '30ポイントGET', onPress: handleLoginBonusPress },
                  { text: '3ポイントGET', onPress: () => handleLoginBonusWithoutAdPress(setShowModal, setPoint) },
                  { text: 'キャンセル', style: 'cancel'}
                ]
                )
            }}
            disabled={userData.isLoginBonus}
          />
          <RewardItem
            text='CM視聴'
            desc={`あと${userData.dailyCount}回`}
            buttonLabel={userData.dailyCount === 0 ? '取得済' : 'GET'}
            style={{ opacity: userData.dailyCount === 0 ? 0.5 : 1 }}
            onPress={() => {
              Alert.alert(
                '広告視聴報酬',
                '広告を視聴して30ポイントが獲得できます。どうしますか？',
                [
                  { text: '30ポイントGET', onPress: handleDailyRewardPress },
                  { text: 'キャンセル', style: 'cancel' }
                ]
              )
            }}
            disabled={userData.dailyCount === 0}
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
            onPress={() => {
              Alert.alert(
                '歩数報酬',
                '広告を視聴して30ポイント、もしくは視聴せずに3ポイントが獲得できます。どうしますか？',
                [
                  { text: '30ポイントGET', onPress: handleStepRewardPress },
                  { text: '3ポイントGET', onPress: () => handleStepRewardWithoutAdPress(setShowModal, setPoint) },
                  { text: 'キャンセル', style: 'cancel' }
                ]
              )
            }}
            disabled={
              userData.dailyStepRewardDoneCount >= 40 ||
              userData.dailyStepRewardCount - userData.dailyStepRewardDoneCount <= 0
            }
          />
          <RewardItem
            text='今日の歩数をシェアする'
            desc={`\\ Instagramシェアキャンペーン /\n詳しくは公式Instagramをチェック!`}
            link='公式はこちら'
            buttonLabel='GET'
            style={{ opacity: userData.isStepShare ? 1 : 0.5 }}
            onPress={() => handleSharePress(setShowModal, setPoint)}
            disabled={!userData.isStepShare}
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
  }
})

export default Reward
