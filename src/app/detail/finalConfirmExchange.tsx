import { View, Text, StyleSheet, Alert, ScrollView, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { router, useLocalSearchParams } from "expo-router"
import { getFunctions, httpsCallable } from "firebase/functions"
import { addDoc, collection, doc, getDoc, Timestamp, updateDoc } from "firebase/firestore"
import { useState, useEffect } from "react"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import Header from "../../componets/Header"
import { db, auth } from "../../config"
import { UserData } from "../../types/userData"
import { RewardItem } from "../../types/rewardItem"
import CommonButton from "../../componets/CommonButton"

const backIcon = (): React.JSX.Element => {
  return (
    <Ionicons
      name='chevron-back'
      size={24}
      color='#FFFFFF'
    />
  )
}

const sendExchangeToSlack = async (userData: UserData, rewardItem: RewardItem) => {
  const functions = getFunctions()
  const notifySlack = httpsCallable(functions, "notifySlackOnExchange")
  await notifySlack({
    userId: auth.currentUser?.uid,
    userName: userData.personName,
    rewardName: rewardItem.name,
    postalCode: userData.postalCode,
    address: userData.address,
    email: userData.email,
    phoneNumber: userData.phoneNumber
  })
}

const handleBackPress = (): void => {
  router.back()
}

const handleSubmitPress = async (
  userData: UserData,
  rewardItem: RewardItem
): Promise<void> => {
  if (auth.currentUser === null) return
  const ref = doc(db, 'users', auth.currentUser.uid)
  const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)

  // 開発者にSlackでユーザーの入力した情報を通知
  await sendExchangeToSlack(userData, rewardItem)

  updateDoc(ref, {
      point: userData.point - (rewardItem?.requirePoint ?? 0)
  })
    .then(() => {
      addDoc(pointRef, {
        point: -(rewardItem?.requirePoint ?? 0),
        createdAt: Timestamp.fromDate(new Date()),
        desc: '商品交換によるポイント消費'
      })
      .then(() => {
        router.replace('/(tabs)/exchange')
        Alert.alert('交換完了', '商品交換が完了しました。')
      })
      .catch((error) => {
        Alert.alert('エラー', 'ポイントログの更新に失敗しました。')
        console.error('Error adding point log:', error)
      })
    })
    .catch((error) => {
      Alert.alert('エラー', '交換に失敗しました。')
      console.error('Error updating user data:', error)
    })

}

const FinalConfirmExchange = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams()
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [rewardItem, setRewardItem] = useState<RewardItem>({
    id: '',
    name: '',
    description: '',
    requirePoint: 0,
    image: ''
  })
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
    const ref = doc(db, 'rewardItems', id as string)
    getDoc(ref)
      .then((docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as RewardItem
          setRewardItem({
            id: docSnap.id,
            name: data.name,
            description: data.description,
            requirePoint: data.requirePoint,
            image: data.image
          })
        }
      })
      .catch((error) => {
        console.error('Error fetching reward item:', error)
      })
  }, [])
  useEffect(() => {
    if (auth.currentUser === null) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    getDoc(ref)
      .then((docSnap) => {
        if (docSnap.exists()) {
          const userData = docSnap.data() as UserData
          setUserData(userData)
        }
      })
      .catch((error) => {
        console.error('Error fetching user data:', error)
      })
  }, [])

  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='DoggoStep'
        leftText={backIcon()}
        isLeftText
        isRightText={false}
        onPress={handleBackPress}
      />
      <ScrollView style={styles.scroll}>
        <View style={styles.mainContainer}>
          <Text style={styles.rewardName} allowFontScaling={false}>
            {rewardItem?.name}
          </Text>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>お名前</Text>
            <Text style={styles.infoText} allowFontScaling={false}>
              {userData.personName}
            </Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>メールアドレス</Text>
            <Text style={styles.infoText} allowFontScaling={false}>
              {userData.email}
            </Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>電話番号</Text>
            <Text style={styles.infoText} allowFontScaling={false}>
              {userData.phoneNumber}
            </Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>郵便番号</Text>
            <Text style={styles.infoText} allowFontScaling={false}>
              {userData.postalCode}
            </Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>お届け先</Text>
            <Text style={styles.infoText} allowFontScaling={false}>{userData.address}</Text>
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <Text style={styles.subText} allowFontScaling={false}>
            上記の内容でお間違いないですか？
          </Text>
          <CommonButton
            label='確定'
            style={{ marginBottom: 24, opacity: isSubmitting ? 0.5 : 1 }}
            onPress={async () => {
              setIsSubmitting(true)
              await handleSubmitPress(userData, rewardItem)
              setIsSubmitting(false)
            }}
            disabled={isSubmitting}
          />
          <CommonButton
            label='キャンセル'
            style={{ backgroundColor: '#ACACAB' }}
            onPress={handleBackPress}
            disabled={isSubmitting}
          />
        </View>
      </ScrollView>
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
  mainContainer: {
    padding: 24
  },
  rewardName: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#F48C66'
  },
  infoContainer: {
    marginBottom: 16
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    marginBottom: 8
  },
  bottomContainer: {
    paddingHorizontal: 24,
    paddingBottom: 240,
    alignItems: 'center'
  },
  subText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
    textAlign: 'center',
    color: '#666666'
  }
})

export default FinalConfirmExchange
