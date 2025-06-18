import { View, ScrollView, Text, StyleSheet, Image, TouchableOpacity, Platform } from "react-native"
import { Link, router, useFocusEffect, useLocalSearchParams } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { doc, getDoc } from "firebase/firestore"
import { useCallback, useEffect, useState } from "react"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { auth, db } from "../../config"
import Header from "../../componets/Header"
import PointBox from "../../componets/PointBox"
import CommonButton from "../../componets/CommonButton"
import { type RewardItem } from "../../types/rewardItem"
import { type UserData } from "../../types/userData"

const backIcon = (): React.JSX.Element => {
  return (
    <Ionicons
      name='chevron-back'
      size={24}
      color='#FFFFFF'
    />
  )
}

const handlePress = (id: string): void => {
  router.push({pathname: '/detail/confirmExchange', params: { id }})
}

const handleBackPress = (): void => {
  router.back()
}

const GiftDetail = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams()
  const [rewardItem, setRewardItem] = useState<RewardItem | null>(null)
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
  useFocusEffect(
    useCallback(() => {
      let isActive = true
      const fetchUserData = async () => {
        if (auth.currentUser === null) return
        const ref = doc(db, 'users', auth.currentUser.uid)
        const docSnap = await getDoc(ref)
        if (docSnap.exists() && isActive) {
          const userData = docSnap.data() as UserData
          setUserData(userData)
        }
      }
      fetchUserData()
      return () => {
        isActive = false
      }
    }, [])
  )
  useEffect(() => {
  if (auth.currentUser === null) return
  const fetchRewardItem = async () => {
    const ref = doc(db, 'rewardItems', String(id))
    const rewardDoc = await getDoc(ref)
    if (rewardDoc.exists()) {
      const { name, description, requirePoint, image } = rewardDoc.data() as RewardItem
      setRewardItem({
        id: rewardDoc.id,
        name,
        description,
        requirePoint,
        image
      })
    }
  }
  fetchRewardItem()
}, [id])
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
      <ScrollView>
        <PointBox
          point={userData.point}
          style={{ paddingTop: 24, paddingBottom: 16 }}
        />

        <View style={styles.giftContainer}>
          <View style={styles.giftNameBox}>
            <Text style={styles.giftName} allowFontScaling={false}>
              {`●${rewardItem?.name}`}
            </Text>
          </View>
          <View style={styles.giftPictureBox}>
            <Image
              source={{ uri: rewardItem?.image }}
              style={styles.giftPicture}
              resizeMode='cover'
            />
          </View>
          <ScrollView
            style={styles.giftDescBox}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            <Text style={styles.giftDesc} allowFontScaling={false}>
              {rewardItem?.description || 'このギフトの説明はありません。'}
            </Text>
          </ScrollView>
          <View style={styles.giftRequirePointBox}>
            <Text style={styles.giftRequirePoint} allowFontScaling={false}>
              {`必要ポイント : ${rewardItem?.requirePoint}`}
            </Text>
            {userData.point < (rewardItem?.requirePoint ?? 0) && (
              <Text style={styles.giftRequirePointSub} allowFontScaling={false}>
                ポイントが足りません
              </Text>
            )}
          </View>
            <View style={styles.bottomContainer}>
              <CommonButton
              label='交換する'
              style={{
                shadowColor: '#000',
                shadowOpacity: 0.25,
                shadowOffset: {
                width: 4,
                height: 4
                },
                shadowRadius: 8,
                elevation: 4,
                opacity: userData.point < (rewardItem?.requirePoint ?? 0) ? 0.5 : 1
              }}
              onPress={() => handlePress(rewardItem?.id ?? '')}
              disabled={userData.point < (rewardItem?.requirePoint ?? 0)}
              />
            </View>
            <View style={styles.policyContainer}>
              <Text style={styles.policyText} allowFontScaling={false}>
                ※交換を取り消すことはできません。
              </Text>
              <Link href='/detail/exchangePolicy' asChild>
                <TouchableOpacity>
                  <Text style={styles.policyLink} allowFontScaling={false}>
                    ポイント交換に関するポリシー
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
        </View>
      </ScrollView>

    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40
  },
  giftContainer: {
    paddingHorizontal: 32,
    paddingTop: 16
  },
  giftNameBox: {
    marginBottom: 16
  },
  giftName: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#F48C66'
  },
  giftPictureBox: {
    height: 300,
    marginBottom: 24,
    justifyContent: 'center',
    alignItems: 'center'
  },
  giftPicture: {
    width: '100%',
    height: 300
  },
  giftDescBox: {
    height: 176,
    marginBottom: 40,
    padding: 16,
    borderColor: '#F48C66',
    borderWidth: 1,
    borderRadius: 5
  },
  giftDesc: {
    fontSize: 12,
    lineHeight: 16
  },
  giftRequirePointBox: {
    marginBottom: 8,
    alignItems: 'center'
  },
  giftRequirePoint: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    color: 'red'
  },
  giftRequirePointSub: {
    marginTop: 8,
    fontSize: 12,
    lineHeight: 16,
    color: 'red'
  },
  bottomContainer: {
    alignItems: 'center',
    marginBottom: 16
  },
  policyContainer: {
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 32
  },
  policyText: {
    fontSize: 14,
    lineHeight: 16
  },
  policyLink: {
    fontSize: 14,
    lineHeight: 16,
    color: '#3A94FA',
    textDecorationLine: 'underline',
    marginTop: 8
  }
})

export default GiftDetail
