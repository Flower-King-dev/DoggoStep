import {
  View, Text, TextInput, TouchableOpacity,
  ImageBackground, Image,
  StyleSheet, Alert
} from 'react-native'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

import { auth, db } from '../../config'
import bgImage from '../../../assets/login-signup-bg.png'
import logo from '../../../assets/logo.png'
import CommonButton from '../../componets/CommonButton'

const handlePress = (email: string, password: string): void => {
  // 会員登録
  console.log('Email:', email)
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const userId = userCredential.user.uid
      const ref = doc(db, 'users', userId)
      setDoc(ref, {
        email,
        name: '',
        sex: '',
        birthday: null,
        breed: '',
        profilePicture: '',
        stepCount: 0,
        calorieCount: 0,
        point: 0
      })
        .then(() => {
          console.log('ユーザー登録完了')
          router.replace('/auth/nameRegister')
        })
        .catch((error) => {
          console.error(error)
          Alert.alert('エラー', 'データベースの登録に失敗しました。')
        })
    })
    .catch((error) => {
      console.log(error)
      Alert.alert('エラー', '登録に失敗しました。')
    })
}

const Signup = (): React.JSX.Element => {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  return (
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
          </View>
          <View style={styles.buttonContainer}>
            <CommonButton
              label="登録"
              style={{ marginBottom: 32 }}
              onPress={() => handlePress(email, password)}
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
        </View>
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
  }

})

export default Signup
