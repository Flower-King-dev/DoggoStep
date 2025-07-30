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
import * as Linking from "expo-linking"
import { RewardedAd, RewardedAdEventType, TestIds } from "react-native-google-mobile-ads"
import { getTrackingPermissionsAsync } from "expo-tracking-transparency"

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"
import RewardModal from "../../componets/RewardModal"

const adRewardedUnitId = __DEV__ ? TestIds.REWARDED :
  Platform.OS === 'ios'
  ? 'ca-app-pub-3277177834083128/7970314699' // iOSの実際の広告ユニットID
  : 'ca-app-pub-3277177834083128/6552872384' // Androidの実際の広告ユニットID

const Reward = (): React.JSX.Element => {
  const [isAdLoaded, setIsAdLoaded] = useState(false)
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

  // RewardedAdインスタンスをuseRefで管理
  const rewardedRef = useRef<RewardedAd | null>(null)

  const purposeRef = useRef<string>('')

  // RewardedAdの生成とロード
  const createAndLoadAd = () => {
    // 既存のイベントリスナーは自動でクリーンアップされる
    const rewarded = RewardedAd.createForAdRequest(adRewardedUnitId, {
      requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted',
      keywords: ['dog', 'walking', 'health']
    })
    rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
      setIsAdLoaded(true)
    })
    rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, (reward) => {
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
        const rewardAmount = reward.amount || 0
        const rewardType = reward.type || 'unknown'
        console.log(`Rewarded ad earned: ${rewardAmount} ${rewardType}`)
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
    })
    rewarded.load()
    rewardedRef.current = rewarded
  }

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

  useEffect(() => {
    // createAndLoadAd()
    return () => {
      rewardedRef.current = null
    }
  }, [])

  // 各ボタンのハンドラ
  const handleLoginBonusPress = async () => {
    // if (isAdLoaded && rewardedRef.current) {
      setIsAdLoaded(false)
      purposeRef.current = 'login'
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid)
      const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
      await updateDoc(userRef, {
        point: increment(15),
        isLoginBonus: true
      })
      await addDoc(pointRef, {
        point: 15,
        createdAt: Timestamp.fromDate(new Date()),
        desc: '補填ログインボーナス'
      })
    }
    setPoint(15)
    setShowModal(true)
    //   await rewardedRef.current.show()
    //   createAndLoadAd() // 新しいインスタンスで再ロード
    // } else {
    //   Alert.alert('広告の読込中です。')
    // }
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

  // const handleDailyRewardPress = async () => {
  //   if (isAdLoaded && rewardedRef.current) {
  //     setIsAdLoaded(false)
  //     purposeRef.current = 'daily'
  //     await rewardedRef.current.show()
  //     createAndLoadAd()
  //   } else {
  //     Alert.alert('広告の読込中です。')
  //   }
  // }

  const handleStepRewardPress = async () => {
    // if (isAdLoaded && rewardedRef.current) {
      setIsAdLoaded(false)
      purposeRef.current = 'step'
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid)
      const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
      await updateDoc(userRef, {
        point: increment(15),
        dailyStepRewardDoneCount: increment(1)
      })
      await addDoc(pointRef, {
        point: 15,
        createdAt: Timestamp.fromDate(new Date()),
        desc: '歩数補填報酬'
      })
    }
    setPoint(15)
    setShowModal(true)
    //   await rewardedRef.current.show()
    //   createAndLoadAd()
    // } else {
    //   Alert.alert('広告の読込中です。')
    // }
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

  // SNSにシェアしたときの処理
  const handleSharePress = async (
    steps: number,
    setShowModal: (value: boolean) => void,
    setPoint: (value: number) => void
  ): Promise<void> => {
    const tweetText = encodeURIComponent(`今日の DoggoStep 🐶🚶‍♂️${'\n'}一緒に歩いた歩数は…なんと ${steps}歩！！${'\n'}${'\n'}毎日の散歩でポイントもらえるアプリで記録中🎁${'\n'}▼アプリはこちら${'\n'}https://apps.apple.com/jp/app/doggostep/id6747307229${'\n'}${'\n'}@DoggoStep${'\n'}${'\n'}#犬の散歩 #愛犬との暮らし #犬活 #歩数記録`)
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
                '補填報酬で15ポイント、もしくは3ポイントが獲得できます。どうしますか？',
                [
                  { text: '15ポイントGET', onPress: handleLoginBonusPress },
                  { text: '3ポイントGET', onPress: () => handleLoginBonusWithoutAdPress(setShowModal, setPoint) },
                  { text: 'キャンセル', style: 'cancel'}
                ]
                )
            }}
            disabled={userData.isLoginBonus}
          />
          {/* <RewardItem
            text='CM視聴'
            desc={`あと${userData.dailyCount}回`}
            buttonLabel={userData.dailyCount === 0 ? '取得済' : `広告を見て${'\n'}GET`}
            style={{ opacity: userData.dailyCount === 0 ? 0.5 : 1 }}
            onPress={handleDailyRewardPress}
            disabled={userData.dailyCount === 0}
          /> */}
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
                '補填報酬で15ポイント、もしくは3ポイントが獲得できます。どうしますか？',
                [
                  { text: '15ポイントGET', onPress: handleStepRewardPress },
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
  }
})

export default Reward
