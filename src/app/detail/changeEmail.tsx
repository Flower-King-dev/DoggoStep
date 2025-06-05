import { View, TextInput, Text, StyleSheet, Alert } from "react-native"
import { router } from "expo-router"
import { useState, useEffect } from "react"
import {
  EmailAuthProvider, reauthenticateWithCredential, verifyBeforeUpdateEmail,
  signOut
} from "firebase/auth"

import { auth } from "../../config"
import Header from "../../componets/Header"
import CommonButton from "../../componets/CommonButton"


const handleCancelPress = (): void => {
  router.back()
}
const ChangeEmail = () => {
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
    <View style={styles.container}>
      <Header
        title='Email設定'
        leftText='キャンセル'
        isRightText={false}
        isLeftText
        onPress={handleCancelPress}
      />
      <View>
        <Text style={styles.label}>Change Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter new email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Text style={styles.label}>パスワード</Text>
        <TextInput
          style={styles.input}
          placeholder="パスワードを入力"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <CommonButton
          label={loading ? "変更中..." : "変更"}
          onPress={handleChangeEmail}
          disabled={loading}
        />
        <CommonButton
          label='キャンセル'
          style={{ backgroundColor: '#ACACAB' }}
          onPress={handleCancelPress}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: "#333"
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 20
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  }
})

export default ChangeEmail
