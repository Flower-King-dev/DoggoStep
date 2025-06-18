import { View, Text, StyleSheet, TextInput, Alert, ScrollView, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { doc, getDoc, updateDoc } from "firebase/firestore"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import { type RewardItem } from "../../types/rewardItem"
import { type UserData } from "../../types/userData"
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

const handleBackPress = (): void => {
  router.back()
}

const prefectures = [
  "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
  "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県",
  "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県",
  "岐阜県", "静岡県", "愛知県", "三重県",
  "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県",
  "鳥取県", "島根県", "岡山県", "広島県", "山口県",
  "徳島県", "香川県", "愛媛県", "高知県",
  "福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県"
]
const isValidAddress = (address: string) => {
  return prefectures.some(pref => address.startsWith(pref))
}

const handleSubmitPress = async(
  userData: UserData,
  id: string
): Promise<void> => {
  if (auth.currentUser === null) return
  const ref = doc(db, 'users', auth.currentUser.uid)
  // 入力チェック: すべての項目が入力されているか確認
  if (
    !userData.personName ||
    !userData.phoneNumber ||
    !userData.postalCode ||
    !userData.address
  ) {
    Alert.alert('入力エラー', 'すべての項目を入力してください。')
    return
  }
  // 郵便番号が7桁の数字かバリデーション
  if (!/^\d{7}$/.test(userData.postalCode)) {
    Alert.alert('入力エラー', '郵便番号は7桁の数字(ハイフン不要)で入力してください。')
    return
  }

  // 住所が都道府県から始まるかバリデーション
  if (!isValidAddress(userData.address)) {
    Alert.alert('入力エラー', '住所は都道府県から入力してください。')
    return
  }

  updateDoc(ref, {
    personName: userData.personName,
    phoneNumber: userData.phoneNumber,
    postalCode: userData.postalCode,
    address: userData.address
  })
    .then(() => {
      router.push({ pathname: '/detail/finalConfirmExchange', params: { id } })
    })
    .catch((error) => {
      Alert.alert('エラー', '交換に失敗しました。')
      console.error('Error updating user data:', error)
    })
}

const ConfirmExchange = (): React.JSX.Element => {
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
            <TextInput
              style={styles.input}
              placeholder='お名前を入力してください'
              textContentType="name"
              autoCapitalize="none"
              value={userData.personName}
              onChangeText={(text) => setUserData({ ...userData, personName: text })}
              allowFontScaling={false}
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>メールアドレス</Text>
            <Text style={[styles.input, styles.email]}>{userData.email}</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>電話番号</Text>
            <TextInput
              style={styles.input}
              placeholder='電話番号を入力してください'
              autoCapitalize="none"
              textContentType="telephoneNumber"
              value={userData.phoneNumber}
              onChangeText={(text) => setUserData({ ...userData, phoneNumber: text })}
              allowFontScaling={false}
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>郵便番号</Text>
            <TextInput
              style={styles.input}
              autoCapitalize="none"
              placeholder='郵便番号を入力してください(ハイフン不要)'
              textContentType="postalCode"
              value={userData.postalCode}
              onChangeText={(text) => setUserData({ ...userData, postalCode: text })}
              allowFontScaling={false}
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText} allowFontScaling={false}>お届け先</Text>
            <TextInput
              style={styles.input}
              autoCapitalize="none"
              placeholder='お届け先を入力してください'
              value={userData.address}
              onChangeText={(text) => setUserData({ ...userData, address: text })}
              allowFontScaling={false}
            />
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <CommonButton
            label='送信'
            style={{ marginBottom: 24, opacity: isSubmitting ? 0.5 : 1 }}
            onPress={async () => {
              setIsSubmitting(true)
              await handleSubmitPress(userData, id as string)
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
  input: {
    height: 48,
    borderColor: '#D9D9D9',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16
  },
  email: {
    paddingVertical: 12
  },
  bottomContainer: {
    paddingHorizontal: 24,
    paddingBottom: 240,
    alignItems: 'center'
  }
})

export default ConfirmExchange
