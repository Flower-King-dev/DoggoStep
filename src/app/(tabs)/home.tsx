import {
  View, Text, Image, ImageBackground,
  StyleSheet, ScrollView,
  Platform, Alert, Linking
} from 'react-native'
import { router } from 'expo-router'
import { doc, onSnapshot, updateDoc, getDoc, increment, collection, addDoc, Timestamp } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { Pedometer } from 'expo-sensors'
import * as TrackingTransparency from 'expo-tracking-transparency'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Constants from 'expo-constants'

import { db, auth } from '../../config'
import bgImage from '../../../assets/home-bg.png'
import profileDefault from '../../../assets/profile-default.png'
import Header from '../../componets/Header'
import RecordItem from '../../componets/RecordItem'
import CircleButton from '../../componets/CircleButton'
import { type UserData } from '../../types/userData'
import { AppState } from 'react-native'
import RewardModal from '../../componets/RewardModal'

/**
 * handleStartPress is now a factory that takes userData as an argument.
 */
let appStateListener: { remove: () => void } | null = null

const LAST_CHECKED_DATE_KEY = 'lastCheckedDate'
const IS_WALKING_KEY = 'isWalking'

const handleStartPress = async(): Promise<void> => {
  const now = new Date()
  await AsyncStorage.setItem(LAST_CHECKED_DATE_KEY, now.toISOString())

  // 計測開始時の歩数を取得
  Pedometer.getStepCountAsync(new Date(Date.now() - 1000 * 60 * 60 * 24), now)
    .then(async () => {
      await AsyncStorage.setItem(LAST_CHECKED_DATE_KEY, new Date().toISOString())
    })

  // フォアグラウンド復帰時の処理
  const handleAppStateChange = async (nextAppState: string) => {
    if (nextAppState === 'active') {
      const lastCheckedDateStr = await AsyncStorage.getItem(LAST_CHECKED_DATE_KEY)
      const lastCheckedDate = lastCheckedDateStr ? new Date(lastCheckedDateStr) : new Date()
      const now = new Date()
      Pedometer.getStepCountAsync(lastCheckedDate, now)
        .then(async result => {
          const diff = result.steps
          // 歩数の差分をDBに加算
          if (auth.currentUser) {
            const ref = doc(db, 'users', auth.currentUser.uid)
            getDoc(ref).then((docSnap) => {
              if (docSnap.exists()) {
                const currentStepCount = (docSnap.data().stepCount || 0)
                updateDoc(ref, {
                  stepCount: currentStepCount + diff
                })
              }
            })
          }
          await AsyncStorage.setItem(LAST_CHECKED_DATE_KEY, now.toISOString())
        })
    }
  }

  appStateListener = AppState.addEventListener('change', handleAppStateChange)
}

const handleFinishPress = (): void => {
  if (appStateListener) {
    appStateListener.remove()
    appStateListener = null
  }
}

const Home = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [rewardPreviousStepCountPoint, setRewardPreviousStepCountPoint] = useState(0)
  const [previousDate, setPreviousDate] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [isWalking, setIsWalking] = useState(false)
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
  // トラッキング許可を求める
  useEffect(() => {
    const requestPermission = async () => {
      const { status } = await TrackingTransparency.getTrackingPermissionsAsync()
      if (status !== 'granted') {
        await TrackingTransparency.requestTrackingPermissionsAsync()
      }
    }
    requestPermission()
  }, [])
  // 2. 初回マウント時にAsyncStorageから値を復元
  useEffect(() => {
    const loadIsWalking = async () => {
      const value = await AsyncStorage.getItem(IS_WALKING_KEY)
      if (value !== null) setIsWalking(value === 'true')
    }
    loadIsWalking()
  }, [])
  // 3. isWalkingが変わるたびに保存
  useEffect(() => {
    AsyncStorage.setItem(IS_WALKING_KEY, isWalking ? 'true' : 'false')
  }, [isWalking])
  // 歩数から消費カロリーを計算
  useEffect(() => {
    const calorieCount = Math.round((userData.stepCount || 0) * 0.00948)
    setUserData(prev => ({
      ...prev,
      calorieCount
    }))
    if (auth.currentUser) {
      const ref = doc(db, 'users', auth.currentUser.uid)
      updateDoc(ref, { calorieCount })
    }
  }, [userData.stepCount])
  useEffect(() => {
    const step = userData.stepCount || 0
    const rewardCount = Math.floor(step / 500)
    if (userData.dailyStepRewardCount !== rewardCount) {
      setUserData(prev => ({
        ...prev,
        dailyStepRewardCount: rewardCount
      }))
      if (auth.currentUser) {
        const ref = doc(db, 'users', auth.currentUser.uid)
        updateDoc(ref, { dailyStepRewardCount: rewardCount })
      }
    }
  }, [userData.stepCount])
  // ログイン数をカウントする＋ユーザーデータ取得（リスナーを1つに統合）
  useEffect(() => {
    if (auth.currentUser === null) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
    let isProcessing = false
    const unsubscribe = onSnapshot(ref, async (docSnap) => {
      if (!docSnap.exists()) return
      const userDataFromDb = docSnap.data() as UserData
      const today = new Date()
      const lastLogin = userDataFromDb.lastLogin ?
        new Date(userDataFromDb.lastLogin.seconds * 1000) : null

      // 日付が変わっていればログインカウントを増やす
      // 日付が変わっていれば歩数をリセットする
      if (
        !isProcessing &&
        (
          !lastLogin ||
          lastLogin.getFullYear() !== today.getFullYear() ||
          lastLogin.getMonth() !== today.getMonth() ||
          lastLogin.getDate() !== today.getDate()
        )
      ) {
        isProcessing = true
        if (userDataFromDb.stepCount > 0) {
          let rewardPreviousStepCount =
            Math.round(userDataFromDb.stepCount / 100) // 100歩ごとに1ポイント
          if (rewardPreviousStepCount > 200) {
            // 前回の歩数ボーナスは、200ポイントを上限にする
            setRewardPreviousStepCountPoint(200)
            rewardPreviousStepCount = 200
          } else {
            setRewardPreviousStepCountPoint(rewardPreviousStepCount)
          }
          await updateDoc(ref, {
            point: increment(rewardPreviousStepCount)
          })
          await addDoc(pointRef, {
            point: rewardPreviousStepCount,
            createdAt: Timestamp.fromDate(new Date()),
            desc: '前回の歩数ボーナス'
          })
          const previousDate =
            lastLogin ? `${lastLogin.getMonth() + 1}/${lastLogin.getDate()}` : ''
          setPreviousDate(previousDate)
          setShowModal(true)
        }
        await updateDoc(ref, {
          totalLoginCount: (userDataFromDb.totalLoginCount || 0) + 1,
          lastLogin: Timestamp.fromDate(new Date()),
          stepCount: 0,
          calorieCount: 0,
          isStepShare: false,
          dailyCount: 5,
          isLoginBonus: false,
          dailyStepRewardDoneCount: 0,
          dailyStepRewardCount: 0
        })
        isProcessing = false
      }
      setUserData(userDataFromDb)
    })
    return unsubscribe
  }, [])
  // メールアドレスの変更を行った場合、Firestoreのユーザーデータも更新する
  useEffect(() => {
    const updateFirestoreEmailIfNeeded = async () => {
      if (auth.currentUser && auth.currentUser.emailVerified) {
        const userRef = doc(db, "users", auth.currentUser.uid)
        await updateDoc(userRef, { email: auth.currentUser.email })
      }
    }
    updateFirestoreEmailIfNeeded()
  }, [])
  // アプリのバージョンチェック
  useEffect(() => {
    const checkAppVersion = async () => {
      const latestVersion = Platform.OS === 'ios'
        ? '1.0.5' // iOSの最新バージョン
        : '1.0.0' // Androidの最新バージョン
      const currentVersion = Constants.expoConfig?.version

      if (currentVersion !== latestVersion) {
        Alert.alert(
          'アップデートのお知らせ',
          '新しいバージョンのアプリがあります。アップデートしてください。',
          [
            {
              text: 'アップデート',
              onPress: () => {
                // App Store/Google PlayのアプリページURLに遷移
                const url = Platform.OS === 'ios'
                  ? 'https://apps.apple.com/jp/app/doggostep/id6747307229'
                  : 'https://play.google.com/store/apps/details?id=com.smartsiteworks.doggostep'
                Linking.openURL(url)
              }
            }
          ],
          { cancelable: false }
        )
      }
    }
    checkAppVersion()
  }, [])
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

      <ImageBackground
        source={bgImage}
        style={styles.bg}
      >
        <ScrollView style={styles.scroll}>

          <View style={styles.profile}>
            <View style={styles.profilePictureBox}>
              <Image
                source={userData.profilePicture ? { uri: userData.profilePicture } : profileDefault}
                style={styles.profilePicture}
              />
            </View>
            <View style={styles.profileTextBox}>
              <Text style={styles.profileText} allowFontScaling={false}>
                {userData.name ? userData.name : '名前 : 未設定'}
              </Text>
              {userData.breed.length < 5 ?
                <Text style={styles.profileText} allowFontScaling={false}>
                  {userData.breed}・{userData.sex}
                </Text>
                :
                <Text style={styles.profileText} allowFontScaling={false}>
                  {`${userData.breed.slice(0, 8)}${userData.breed.length > 9 ? '...' : ''}\n${userData.sex}`}
                </Text>
              }
            </View>
          </View>

          <View>
            <RecordItem
              text={`歩数 : ${userData.stepCount.toLocaleString()}歩`}
              isButton
              buttonLabel='獲得画面へ'
              style={{ width: 104 }}
              onPress={() => router.push('/(tabs)/reward')}
            />
            <RecordItem
              text={`消費カロリー : 約${userData.calorieCount.toLocaleString()}kcal`}
              isButton={false}
            />

          </View>
          <View style={styles.bottomContainer}>
            {isWalking ? (
              <CircleButton
                onPress={() => {
                  Alert.alert(
                    'お散歩を終了しますか？',
                    'お散歩を終了すると、歩数の計測が停止します。',
                    [
                      {
                        text: 'キャンセル',
                        style: 'cancel'
                      },
                      {
                        text: '終了',
                        onPress: () => {
                          setIsWalking(false)
                          handleFinishPress()
                        }
                      }
                    ]
                  )
                }}
              >
                FINISH
              </CircleButton>
            ) : (
              <CircleButton
                onPress={() => {
                  setIsWalking(true)
                  handleStartPress()
                }}
              >
                START
              </CircleButton>
            )}
          </View>
          <RewardModal
            showModal={showModal}
            setShowModal={setShowModal}
            point={rewardPreviousStepCountPoint}
            date={previousDate}
          />
        </ScrollView>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  bg: {
    flex: 1
  },
  scroll: {
    flex: 1
  },
  profile: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 32
  },
  profilePictureBox: {
    marginRight: 40
  },
  profilePicture: {
    width: 160,
    height: 160,
    borderRadius: 80
  },
  profileTextBox: {
    justifyContent: 'center'
  },
  profileText: {
    fontSize: 20,
    lineHeight: 24,
    marginBottom: 8
  },
  bottomContainer: {
    paddingVertical: 36,
    alignItems: 'center'
  }
})

export default Home
