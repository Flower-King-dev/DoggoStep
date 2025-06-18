import { View, TextInput, Text, StyleSheet, Alert, Platform } from "react-native"
import { router } from "expo-router"
import { useState, useEffect } from "react"
import {
  EmailAuthProvider, reauthenticateWithCredential, verifyBeforeUpdateEmail,
  signOut
} from "firebase/auth"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { auth } from "../../config"
import Header from "../../componets/Header"
import CommonButton from "../../componets/CommonButton"


const handleCancelPress = (): void => {
  router.back()
}
const ChangeEmail = () => {
  const insets = useSafeAreaInsets()
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    const fetchUserEmail = async () => {
      if (auth.currentUser) {
        setEmail(auth.currentUser.email || "")
      }
    }
    fetchUserEmail()
  }, [])

  const handleChangeEmail = async () => {
    if (!email) {
      Alert.alert("エラー", "メールアドレスを入力してください")
      return
    }
    if (auth.currentUser && email === auth.currentUser.email) {
      Alert.alert("エラー", "新しいメールアドレスを入力してください")
      return
    }
    setLoading(true)
    try {
      if (auth.currentUser && auth.currentUser.email) {
        // 再認証
        const credential = EmailAuthProvider.credential(auth.currentUser.email, password)
        await reauthenticateWithCredential(auth.currentUser, credential)
        // メールアドレス変更
        await verifyBeforeUpdateEmail(auth.currentUser, email)
        Alert.alert(
          "確認メールを送信しました",
          "新しいメールアドレスに届いたメールのリンクをクリックして認証を完了し、再度ログインしてください。"
        )
        // メールアドレス変更後はログアウトしてトップ画面に戻る
        await signOut(auth)
        router.replace("/auth/login")
      }
    } catch (error: unknown) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as { code: string }).code === "auth/invalid-login-credentials"
      ) {
        Alert.alert("エラー", "パスワードが間違っています")
        return
      }
      Alert.alert("エラー", "メールアドレスの変更に失敗しました")
      console.log("メールアドレスの変更エラー:", error instanceof Error && error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='Email設定'
        leftText='キャンセル'
        isRightText={false}
        isLeftText
        onPress={handleCancelPress}
      />
      <View style={styles.mainContainer}>
        <Text style={styles.label} allowFontScaling={false}>メールアドレス</Text>
        <TextInput
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          allowFontScaling={false}
        />
        <Text style={styles.label} allowFontScaling={false}>パスワード</Text>
        <TextInput
          style={styles.input}
          placeholder="パスワードを入力"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          allowFontScaling={false}
        />
        <View style={styles.bottomContainer}>
          <CommonButton
            label={loading ? "変更中..." : "変更"}
            onPress={handleChangeEmail}
            disabled={loading}
          />
          <CommonButton
            label='キャンセル'
            style={{ backgroundColor: '#ACACAB', marginTop: 24 }}
            onPress={handleCancelPress}
          />
        </View>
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
    padding: 32,
    justifyContent: 'flex-start'
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    color: "#333"
  },
  input: {
    height: 48,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 8,
    fontSize: 18,
    marginBottom: 24
  },
  bottomContainer: {
    marginTop: 32,
    alignItems: 'center'
  }
})

export default ChangeEmail
