import { View, Text, TextInput, ImageBackground, StyleSheet, Image } from 'react-native'

import bgImage from '../../../assets/signup-bg.png'
import logo from '../../../assets/logo.png'
import CommonButton from '../../componets/CommonButton'

const Login = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={bgImage}
        style={styles.bg}
      >
        <View>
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
            />
            <TextInput
              style={styles.input}
              placeholder="パスワード"
              autoCapitalize="none"
              secureTextEntry
            />
          </View>
          <View style={styles.buttonContainer}>
            <CommonButton
              label="ログイン"
              style={{ marginBottom: 32 }}
            />
          </View>
          <View style={styles.bottomContainer}>
            <Text style={styles.bottomText}>会員登録はまだですか？</Text>
            <Text style={styles.bottomLink}>サインアップはこちら</Text>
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

})

export default Login
