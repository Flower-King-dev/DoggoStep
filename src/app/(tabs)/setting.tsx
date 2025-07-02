import {
  View, Text, TouchableOpacity,
  Image, StyleSheet, Alert,
  LayoutChangeEvent,
  Modal,
  Platform
} from 'react-native'
import { router, useFocusEffect } from 'expo-router'
import { signOut } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useCallback, useEffect, useState } from 'react'
import { Feather } from '@expo/vector-icons'
import { getFunctions, httpsCallable } from "firebase/functions"
import { getApp } from "firebase/app"
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { getTrackingPermissionsAsync } from 'expo-tracking-transparency'

import { auth, db } from '../../config'
import Header from '../../componets/Header'
import profileDefault from '../../../assets/profile-default.png'
import CommonButton from '../../componets/CommonButton'
import { type UserData } from '../../types/userData'
import { BannerAd, TestIds } from 'react-native-google-mobile-ads'


const adBannerUnitId = __DEV__ ? TestIds.BANNER : Platform.OS === 'ios'
  ? 'ca-app-pub-3277177834083128/1598695079' // iOSのバナー広告ユニットID
  : 'ca-app-pub-3277177834083128/6341969456' // Androidのバナー広告ユニットID

const functions = getFunctions(getApp())
const deleteUserWithSubcollections = httpsCallable(functions, "deleteUserWithSubcollections")

const handleLogoutPress = (): void => {
  // ログアウト処理
  signOut(auth)
    .then(() => {
      router.replace('/auth/login')
    })
    .catch(() => {
      Alert.alert('エラー', 'ログアウトに失敗しました。')
    })
}

const handleDeletePress = (userData: UserData, setDeleting: (value: boolean) => void): void => {
  // アカウント削除処理
  const handleDeleteAsync = async () => {
    setDeleting(true)
    try {
      if (auth.currentUser) {
        const email = auth.currentUser.email
        // const ref = doc(db, 'users', auth.currentUser.uid)
        // await deleteDoc(ref)
        await deleteUserWithSubcollections({ userId: auth.currentUser.uid })
        // プロフィール画像が設定されていればStorageから削除
        if (userData.profilePicture) {
          try {
            const { getStorage, ref: storageRef, deleteObject } = await import('firebase/storage')
            const storage = getStorage()
            const pictureRef = storageRef(storage, userData.profilePicture)
            await deleteObject(pictureRef)
          } catch (error) {
            // 画像が存在しない等のエラーは無視
            if ((error as { code?: string }).code !== 'storage/object-not-found') {
              Alert.alert('エラー', 'プロフィール画像の削除に失敗しました。')
            }
          }
        }
        // 削除されたアカウントの情報をdeletedAccountsコレクションに保存
        if (email) {
          const deletedRef = doc(db, "deletedAccounts", email)
          await setDoc(deletedRef, {
            email,
            deletedAt: serverTimestamp()
          })
        }
        // Firebase Authenticationからアカウントを削除
        await auth.currentUser.delete()
          .catch(async (error) => {
            // 再認証が必要な場合
            if (error.code === 'auth/requires-recent-login') {
              Alert.alert('エラー', '再ログイン後に再度お試しください。')
              await signOut(auth)
              // ログイン画面に遷移し、再ログイン後に再度アカウント削除を促す
              router.replace({
                pathname: '/auth/login',
                params: { redirectToDelete: 'true' }
              })
              return
            } else {
              Alert.alert('エラー', 'アカウント削除に失敗しました。')
            }
          })
      }
      Alert.alert('アカウントが削除されました。')
      router.replace('/auth/login')
    } finally {
      setDeleting(false)
    }
  }

  Alert.alert(
    'アカウント削除',
    '本当にアカウントを削除しますか？',
    [
      {
        text: 'キャンセル',
        style: 'cancel'
      },
      {
        text: '削除',
        style: 'destructive',
        onPress: handleDeleteAsync
      }
    ]
  )
}

const Setting = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [deleting, setDeleting] = useState(false)
  const [showEmailModal, setShowEmailModal] = useState<boolean>(false)
  const [trackingStatus, setTrackingStatus] = useState<{status: string}>({ status: 'unavailable' })
  const [adSize, setAdSize] =
    useState<{width: number, height: number}>({width: 320, height: 100})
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
    const fetchTrackingStatus = async () => {
      const status = await getTrackingPermissionsAsync()
      setTrackingStatus(status)
    }
    fetchTrackingStatus()
  }, [])
  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
        Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='設定'
        rightText={<Feather name='settings' size={24} color='#fff' />}
        onPress={() => setShowEmailModal(true)}
        isRightText
        isLeftText={false}
      />
      <Modal
        visible={showEmailModal}
        transparent={true}
        animationType='fade'
        onRequestClose={() => setShowEmailModal(false)}
      >
        <TouchableOpacity
          style={styles.emailModalContainer}
          onPress={() => setShowEmailModal(false)}
        >
          <View
            style={styles.emailModalInner}
            onStartShouldSetResponder={() => true}
          >
            <Text style={styles.emailModalValue} allowFontScaling={false}>
              Email : {auth.currentUser?.email || "未設定"}
            </Text>
            <TouchableOpacity
              style={styles.emailChangeButton}
              onPress={() => {
                setShowEmailModal(false)
                router.push('/detail/changeEmail')
              }}
            >
              <Text style={styles.emailChangeButtonLabel} allowFontScaling={false}>
                メールアドレス変更
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
      <View style={styles.mainContainer}>

        <View style={styles.profileContainer}>
          <TouchableOpacity
            style={styles.profileBox}
            onPress={() => router.push('/detail/profileSetting')}
          >
            <View style={styles.profileTopBox}>
              <View style={styles.profilePictureBox}>
                <Image
                  source={userData.profilePicture ? { uri: userData.profilePicture } : profileDefault}
                  style={styles.profilePicture}
                />
              </View>
              <View style={styles.profileTopRightBox}>
                <Text style={styles.profileTopRightText} allowFontScaling={false}>
                  {userData.name ? `名前 : ${userData.name}` : '名前 : 未設定'}
                </Text>
                <Text style={styles.profileTopRightText} allowFontScaling={false}>
                  {userData.sex ? `性別 : ${userData.sex}` : '性別 : 未設定'}
                </Text>
              </View>
            </View>
            <View>
              <View style={styles.profileBottomBox}>
                <Text style={styles.profileBottomText} allowFontScaling={false}>誕生日</Text>
                <Text style={styles.profileBottomText} allowFontScaling={false}>
                  {userData.birthday
                    ? userData.birthday.toDate
                      ? userData.birthday.toDate().toLocaleDateString()
                      : userData.birthday.toString()
                    : '未設定'}
                </Text>
              </View>
              <View style={styles.profileBottomBox}>
                <Text style={styles.profileBottomText} allowFontScaling={false}>犬種</Text>
                <Text style={styles.profileBottomText} allowFontScaling={false}>
                  {userData.breed ? userData.breed : '未設定'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomContainer}>
          <CommonButton
            label='ログアウト'
            style={{
              backgroundColor: '#fff',
              marginBottom: 32,
              shadowColor: '#000',
              shadowOpacity: 0.25,
              shadowOffset: {
                width: 4,
                height: 4
              },
              shadowRadius: 8,
              elevation: 4,
              opacity: deleting ? 0.5 : 1
            }}
            textStyle={{ color: 'red' }}
            onPress={handleLogoutPress}
            disabled={deleting}
          />
          <CommonButton
            label='アカウント削除'
            style={{
              backgroundColor: '#fff',
              shadowColor: '#000',
              shadowOpacity: 0.25,
              shadowOffset: {
                width: 4,
                height: 4
              },
              shadowRadius: 8,
              elevation: 4,
              opacity: deleting ? 0.5 : 1
            }}
            textStyle={{ color: 'red' }}
            onPress={() => handleDeletePress(userData, setDeleting)}
            disabled={deleting}
          />
        </View>

      </View>

      <View style={styles.bottomBannerContainer} onLayout={onAdContainerLayout}>
        <BannerAd
          unitId={adBannerUnitId}
          size={`${Math.round(adSize.width)}x${Math.round(adSize.height)}`}
          requestOptions={{
            requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted'
          }}
        />
      </View>

    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#F48C66'
  },
  profileContainer: {
    padding: 32
  },
  profileBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 24,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowOffset: {
      width: 8,
      height: 8
    },
    shadowRadius: 10,
    elevation: 10
  },
  profileTopBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  profilePictureBox: {
    marginRight: 40
  },
  profilePicture: {
    width: 80,
    height: 80,
    borderRadius: 40
  },
  profileTopRightBox: {
    justifyContent: 'center'
  },
  profileTopRightText: {
    fontSize: 14,
    lineHeight: 24,
    fontWeight: 'bold'
  },
  profileBottomBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  profileBottomText: {
    fontSize: 14,
    lineHeight: 24,
    fontWeight: 'bold'
  },
  bottomContainer: {
    paddingVertical: 16,
    alignItems: 'center'
  },
  bottomBannerContainer: {
    position: 'absolute',
    bottom: 24,
    left: 40,
    right: 40,
    height: 192,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  emailModalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  emailModalInner: {
    position: 'absolute',
    top: 80,
    right: 0,
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  emailModalValue: {
    fontSize: 16,
    marginBottom: 10
  },
  emailChangeButton: {
    backgroundColor: '#F48C66',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center'
  },
  emailChangeButtonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  }
})

export default Setting
