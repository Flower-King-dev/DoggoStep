import {
  View, StyleSheet, Alert,
  LayoutChangeEvent, ScrollView,
  Platform
} from "react-native"
import { router } from "expo-router"
import { useState, useEffect, useRef } from "react"
import {
  doc, onSnapshot, updateDoc,
  increment, collection, addDoc,
  Timestamp
} from "firebase/firestore"
import * as Linking from "expo-linking"
import { BannerAd, RewardedAd, RewardedAdEventType, TestIds } from "react-native-google-mobile-ads"
import { getTrackingPermissionsAsync } from "expo-tracking-transparency"

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"
import { type UserData } from "../../types/userData"
import RewardModal from "../../componets/RewardModal"

const adBannerUnitId = __DEV__ ? TestIds.BANNER :
  Platform.OS === 'ios'
  ? 'ca-app-pub-3277177834083128/1598695079' // iOSのバナー広告ユニットID
  : 'ca-app-pub-3277177834083128/6341969456' // Androidのバナー広告ユニットID
const adRewardedUnitId = __DEV__ ? TestIds.REWARDED :
  Platform.OS === 'ios'
  ? 'ca-app-pub-3277177834083128/7970314699' // iOSの実際の広告ユニットID
  : 'ca-app-pub-3277177834083128/6552872384' // Androidの実際の広告ユニットID

const Reward = (): React.JSX.Element => {
  const [isAdLoaded, setIsAdLoaded] = useState(false)
  const [adSize, setAdSize] =
    useState<{width: number, height: number}>({width: 320, height: 100})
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

  const onAdContainerLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout
    setAdSize({ width, height })
  }

  // RewardedAdインスタンスをuseRefで管理
  const rewardedRef = useRef<RewardedAd | null>(null)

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
    rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
        updateDoc(userRef, {
          point: increment(30)
        })
        addDoc(pointRef, {
          point: 30,
          createdAt: Timestamp.fromDate(new Date()),
          desc: '広告視聴報酬'
        })
        setPoint(30)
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
    createAndLoadAd()
    return () => {
      rewardedRef.current = null
    }
  }, [])

  // 各ボタンのハンドラ
  const handleLoginBonusPress = async () => {
    if (isAdLoaded && rewardedRef.current) {
      setIsAdLoaded(false)
      await rewardedRef.current.show()
      createAndLoadAd() // 新しいインスタンスで再ロード
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        await updateDoc(userRef, {
          isLoginBonus: true
        })
      }
    } else {
      Alert.alert('広告の読込中です。')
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
        desc: '広告なし報酬'
      })
    }
    setPoint(3)
    setShowModal(true)
  }

  const handleDailyRewardPress = async () => {
    if (isAdLoaded && rewardedRef.current) {
      setIsAdLoaded(false)
      await rewardedRef.current.show()
      createAndLoadAd()
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        await updateDoc(userRef, {
          dailyCount: increment(-1)
        })
      }
    } else {
      Alert.alert('広告の読込中です。')
    }
  }

  const handleStepRewardPress = async () => {
    if (isAdLoaded && rewardedRef.current) {
      setIsAdLoaded(false)
      await rewardedRef.current.show()
      createAndLoadAd()
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        await updateDoc(userRef, {
          dailyStepRewardDoneCount: increment(1)
        })
      }
    } else {
      Alert.alert('広告の読込中です。')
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
        desc: '広告なし報酬'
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
                '広告視聴で30ポイント、視聴しない場合は3ポイントが獲得できます。どうしますか？',
                [
                  { text: '30ポイントGET', onPress: handleLoginBonusPress },
                  { text: '3ポイントGET', onPress: () => handleLoginBonusWithoutAdPress(setShowModal, setPoint) },
                  { text: 'キャンセル', style: 'cancel'}
                ]
                )
            }}
            disabled={userData.isLoginBonus || !isAdLoaded}
          />
          <RewardItem
            text='CM視聴'
            desc={`あと${userData.dailyCount}回`}
            buttonLabel={userData.dailyCount === 0 ? '取得済' : `広告を見て${'\n'}GET`}
            style={{ opacity: userData.dailyCount === 0 ? 0.5 : 1 }}
            onPress={handleDailyRewardPress}
            disabled={userData.dailyCount === 0 || !isAdLoaded}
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
                '広告視聴で30ポイント、視聴しない場合は3ポイントが獲得できます。どうしますか？',
                [
                  { text: '30ポイントGET', onPress: handleStepRewardPress },
                  { text: '3ポイントGET', onPress: () => handleStepRewardWithoutAdPress(setShowModal, setPoint) },
                  { text: 'キャンセル', style: 'cancel' }
                ]
              )
            }}
            disabled={
              userData.dailyStepRewardDoneCount >= 40 ||
              userData.dailyStepRewardCount - userData.dailyStepRewardDoneCount <= 0 ||
              !isAdLoaded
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
      <View style={styles.bottomBannerContainer} onLayout={onAdContainerLayout}>
        <BannerAd
          unitId={adBannerUnitId}
          size={`${Math.round(adSize.width)}x${Math.round(adSize.height)}`}
          requestOptions={{
            requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted'
          }}
        />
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
