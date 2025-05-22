import { View, Text, TextInput, ImageBackground, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { collection, addDoc } from 'firebase/firestore'
import { useState } from 'react'

import { db, auth } from '../../config'
import bgImage from '../../../assets/name-register-bg.png'
import CommonButton from '../../componets/CommonButton'

const handlePress = (name: string): void => {
  // 名前の登録
  if (auth.currentUser === null) { return}
  const ref = collection(db, `users/${auth.currentUser.uid}`)
  addDoc(ref, {
    name
  })
    .then(() => {
      console.log('名前登録完了')
      router.push('/auth/sexRegister')
    })
    .catch((error) => {
      console.error(error)
    })
}

const NameRegister = (): React.JSX.Element => {
  const [name, setName] = useState<string>('')
  return (
    <View style={styles.container}>
      <ImageBackground
        source={bgImage}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={styles.mainContainer}>
          <Text style={styles.title}>ワンちゃんのお名前</Text>
          <TextInput
            placeholder="お名前"
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType='name'
            value={name}
            onChangeText={(text) => setName(text)}
          />
          <CommonButton
            label="次へ"
            onPress={() => handlePress(name)}
          />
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
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32
    },
    title: {
      fontSize: 32,
      lineHeight: 48,
      fontWeight: 'bold',
      color: '#FFFFFF',
      textShadowColor: '#000000',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 1
    },
    input: {
      height: 48,
      width: '100%',
      borderWidth: 1,
      borderColor: '#D9D9D9',
      borderRadius: 10,
      paddingHorizontal: 16,
      backgroundColor: '#fff',
      fontSize: 16,
      marginTop: 40,
      marginBottom: 40
    }
  })

  export default NameRegister
