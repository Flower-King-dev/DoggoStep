import {
  View, Text, TextInput, TouchableOpacity,
  ImageBackground, Image,
  StyleSheet, Alert,
  TouchableWithoutFeedback,
  Keyboard,
  Platform
} from 'react-native'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { auth } from '../../config'
import bgImage from '../../../assets/login-signup-bg.png'
import logo from '../../../assets/logo.png'
import CommonButton from '../../componets/CommonButton'

const handleForgotPassword = async (email: string) => {
  if (!email) {
    Alert.alert("エラー", "メールアドレスを入力してください。")
    return
  }
  try {
    await sendPasswordResetEmail(auth, email)
    Alert.alert("送信完了", "パスワード再設定用のメールを送信しました。")
  } catch (error) {
    Alert.alert("エラー", "メール送信に失敗しました。")
    console.log("パスワードリセットエラー:", error)
  }
}

const handlePress = (email: string, password: string): void => {
  // ログイン
  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      router.replace('/(tabs)/home')
    })
    .catch((error) => {
      if (error.code === 'auth/invalid-email') {
        Alert.alert('エラー', 'メールアドレスの形式が正しくありません。')
      } else if (error.code === 'auth/invalid-login-credentials') {
        Alert.alert('エラー', 'メールアドレスまたはパスワードが正しくありません。')
      } else if (error.code === 'auth/user-not-found') {
        Alert.alert('エラー', 'そのメールアドレスは登録されていません。')
      } else if (error.code === 'auth/wrong-password') {
        Alert.alert('エラー', 'パスワードが正しくありません。')
      } else {
        Alert.alert('エラー', 'ログインに失敗しました。')
      }
      console.log('ログインエラー:', error)
    })
  }

const Login = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={[
        styles.container,
        // Androidのみ下部に安全マージンを追加
        Platform.OS === 'android' && { marginBottom: insets.bottom }
      ]}>
        <ImageBackground
          source={bgImage}
          style={styles.bg}
          resizeMode="cover"
        >
          <View style={styles.mainContainer}>
            <View style={styles.logoBox}>
              <Image style={styles.logo} source={logo} />
              <Text style={styles.logoText} allowFontScaling={false}>DoggoStep</Text>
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
                allowFontScaling={false}
              />
              <TextInput
                style={[styles.input, { marginBottom: 8 }]}
                placeholder="パスワード"
                autoCapitalize="none"
                secureTextEntry
                textContentType='password'
                value={password}
                onChangeText={(text) => setPassword(text)}
                allowFontScaling={false}
              />
            </View>
            <View style={styles.passwordResetContainer}>
              <TouchableOpacity onPress={() => handleForgotPassword(email)}>
                <Text style={styles.passwordResetText} allowFontScaling={false}>
                  パスワードをお忘れですか？
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.buttonContainer}>
              <CommonButton
                label="ログイン"
                style={{ marginBottom: 32 }}
                onPress={() => handlePress(email, password)}
              />
            </View>
            <View style={styles.bottomContainer}>
              <Text style={styles.bottomText} allowFontScaling={false}>
                会員登録はまだですか？
              </Text>
              <Link href='/auth/signup' asChild replace>
                <TouchableOpacity>
                  <Text style={styles.bottomLink} allowFontScaling={false}>
                    サインアップはこちら
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
            <View style={[styles.bottomContainer, { marginTop: 16, paddingVertical: 8 }]}>
              <Link href='/detail/termsOfService' asChild>
                <TouchableOpacity style={styles.bottomLinkBox}>
                  <Text style={styles.bottomLink} allowFontScaling={false}>
                    利用規約
                  </Text>
                </TouchableOpacity>
              </Link>
              <Link href='/detail/privacyPolicy' asChild>
                <TouchableOpacity style={styles.bottomLinkBox}>
                  <Text style={styles.bottomLink} allowFontScaling={false}>
                    プライバシーポリシー
                  </Text>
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
  passwordResetContainer: {
    alignItems: 'flex-end',
    width: 275,
    marginBottom: 16
  },
  passwordResetText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#3A94FA',
    fontWeight: 'bold'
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

export default Login
