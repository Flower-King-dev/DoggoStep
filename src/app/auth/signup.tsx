import {
  View, Text, TextInput, TouchableOpacity,
  ImageBackground, Image,
  StyleSheet, Alert,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import {
  doc, setDoc, collection, query,
  where, getDocs, serverTimestamp,
  getDoc, addDoc,
  Timestamp
} from 'firebase/firestore'

import { auth, db } from '../../config'
import bgImage from '../../../assets/login-signup-bg.png'
import logo from '../../../assets/logo.png'
import CommonButton from '../../componets/CommonButton'

const generateRandomCode = (length = 6): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  for (let i = 0; i < length; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return code
}

const generateUniqueInviteCode = async(): Promise<string> => {
  let unique = false
  let code = ''

  while (!unique) {
    code = generateRandomCode()

    const usersRef = collection(db, 'users')
    const q = query(usersRef, where('inviteCode', '==', code))
    const existing = await getDocs(q)

    if (existing.empty) {
      unique = true
    }
  }

  return code
}

const checkInvitedByExists = async (invitedBy: string): Promise<string | null> => {
  if (!invitedBy) return null
  const usersRef = collection(db, 'users')
  const q = query(usersRef, where('inviteCode', '==', invitedBy))
  const snapshot = await getDocs(q)
  const inviteReward = 1000
  if (!snapshot.empty) {
    // 1件だけのはず
    // 1000ポイント付与
    const userId = snapshot.docs[0].id
    const ref = doc(db, 'users', userId)
    const pointRef = collection(db, `users/${userId}/pointLog`)
    await setDoc(ref, { point: (snapshot.docs[0].data().point || 0) + inviteReward }, { merge: true })
    await addDoc(pointRef, {
      point: inviteReward,
      createdAt: Timestamp.fromDate(new Date()),
      desc: '招待コード入力によるポイント付与'
    })
    return userId
  }
  return null
}

// 削除済みアカウントの確認
const checkDeletedAccount = async (email: string) => {
  const deletedRef = doc(db, "deletedAccounts", email)
  const deletedSnap = await getDoc(deletedRef)
  if (deletedSnap.exists()) {
    const { deletedAt } = deletedSnap.data()
    const now = Timestamp.now()
    // 7日(=604800秒)経過しているか判定
    if (deletedAt && now.seconds - deletedAt.seconds < 604800) {
      return false // まだ再登録不可
    }
  }
  return true // 登録OK
}

const handlePress = async(email: string, password: string, invitedBy: string): Promise<void> => {
  // 会員登録
  const canSignup = await checkDeletedAccount(email)
  if (!canSignup) {
    Alert.alert('エラー', 'このメールアドレスはアカウント削除から7日間は再登録できません。')
    return
  }
  try {
    // 招待コードが入力されている場合は存在チェック
    let invitedByUserId: string | null = null
    if (invitedBy) {
      invitedByUserId = await checkInvitedByExists(invitedBy)
      if (!invitedByUserId) {
        Alert.alert('エラー', '招待コードが正しくありません。')
        return
      }
    }
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const userId = userCredential.user.uid
    const ref = doc(db, 'users', userId)
    const pointRef = collection(db, `users/${userId}/pointLog`)
    const inviteCode = await generateUniqueInviteCode()
    const invitedReward = 1000
    if (invitedByUserId !== null) {
      await setDoc(ref, {
        email,
        name: '',
        sex: '',
        birthday: null,
        breed: '',
        profilePicture: '',
        stepCount: 0,
        calorieCount: 0,
        point: invitedReward,
        inviteCode,
        invitedBy,
        totalLoginCount: 1,
        dailyCount: 5,
        dailyStepRewardCount: 0,
        dailyStepRewardDoneCount: 0,
        lastLogin: serverTimestamp(),
        isStepShare: false,
        isLoginBonus: false,
        personName: '',
        phoneNumber: '',
        address: '',
        postalCode: ''
      })
      await addDoc(pointRef, {
        point: invitedReward,
        createdAt: Timestamp.fromDate(new Date()),
        desc: '招待コード入力によるポイント付与'
      })
    } else {
      await setDoc(ref, {
        email,
        name: '',
        sex: '',
        birthday: null,
        breed: '',
        profilePicture: '',
        stepCount: 0,
        calorieCount: 0,
        point: 0,
        inviteCode,
        invitedBy,
        totalLoginCount: 1,
        dailyCount: 5,
        dailyStepRewardCount: 0,
        dailyStepRewardDoneCount: 0,
        lastLogin: Timestamp.fromDate(new Date()),
        isStepShare: false,
        isLoginBonus: false,
        personName: '',
        phoneNumber: '',
        address: '',
        postalCode: ''
      })
    }
    console.log('ユーザー登録完了')
    router.replace('/auth/nameRegister')
  } catch (error) {
    const err = error as { code?: string }
    if (err.code === 'auth/email-already-in-use') {
      Alert.alert('エラー', 'このメールアドレスはすでに使用されています。')
    } else if (err.code === 'auth/invalid-email') {
      Alert.alert('エラー', 'メールアドレスの形式が正しくありません。')
    } else if (err.code === 'auth/weak-password') {
      Alert.alert('エラー', 'パスワードは6文字以上である必要があります。')
    } else {
      Alert.alert('エラー', '会員登録に失敗しました。')
    }
    console.error(error)
  }
}

const Signup = (): React.JSX.Element => {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [invitedBy, setInvitedBy] = useState<string>('')
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <ImageBackground
          source={bgImage}
          style={styles.bg}
          resizeMode="cover"
        >
          <View style={styles.mainContainer}>
            <View style={styles.logoBox}>
              <Image style={styles.logo} source={logo} />
              <Text style={styles.logoText}>DoggoStep</Text>
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="メールアドレス"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType='emailAddress'
                value={email}
                onChangeText={(text) => setEmail(text)}
              />
              <TextInput
                style={styles.input}
                placeholder="パスワード"
                autoCapitalize="none"
                secureTextEntry
                textContentType='password'
                value={password}
                onChangeText={(text) => setPassword(text)}
              />
              <TextInput
                style={styles.input}
                placeholder="招待コード"
                autoCapitalize="none"
                value={invitedBy}
                onChangeText={(text) => setInvitedBy(text)}
              />
            </View>
            <View style={styles.buttonContainer}>
              <CommonButton
                label="登録"
                style={{ marginBottom: 32 }}
                onPress={() => handlePress(email, password, invitedBy)}
              />
            </View>
            <View style={styles.bottomContainer}>
              <Text style={styles.bottomText}>すでに会員ですか？</Text>
              <Link href='/auth/login' asChild replace>
                <TouchableOpacity>
                  <Text style={styles.bottomLink}>ログインはこちら</Text>
                </TouchableOpacity>
              </Link>
            </View>
            <View style={[styles.bottomContainer, { marginTop: 16, paddingVertical: 8 }]}>
              <Link href='/detail/termsOfService' asChild>
                <TouchableOpacity style={styles.bottomLinkBox}>
                  <Text style={styles.bottomLink}>利用規約</Text>
                </TouchableOpacity>
              </Link>
              <Link href='/detail/privacyPolicy' asChild>
                <TouchableOpacity style={styles.bottomLinkBox}>
                  <Text style={styles.bottomLink}>プライバシーポリシー</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ImageBackground>
      </View>
    </TouchableWithoutFeedback>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  bg: {
    flex: 1
  },
  mainContainer: {
    flex: .9,
    justifyContent: 'center',
    alignItems: 'center'
  },
  logoBox: {
    alignItems: 'center',
    marginTop: 64
  },
  logo: {
    width: 160,
    height: 132
  },
  logoText: {
    marginLeft: 8,
    fontSize: 32,
    lineHeight: 48,
    fontWeight: 'bold',
    color: '#fff'
  },
  inputContainer: {
    marginTop: 40
  },
  input: {
    width: 320,
    height: 56,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 160,
    paddingHorizontal: 16,
    marginBottom: 32,
    backgroundColor: '#fff',
    fontSize: 16
  },
  buttonContainer: {
    marginVertical: 16
  },
  bottomContainer: {
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 16
  },
  bottomText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#fff',
    fontWeight: 'bold'
  },
  bottomLink: {
    fontSize: 16,
    lineHeight: 24,
    color: '#3A94FA',
    fontWeight: 'bold',
    marginLeft: 8
  },
  bottomLinkBox: {
    marginHorizontal: 16
  }

})

export default Signup
