import { View, Text, TextInput, ImageBackground, StyleSheet, Alert, Platform } from 'react-native'
import { router } from 'expo-router'
import { useState } from 'react'
import { doc, updateDoc } from 'firebase/firestore'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from '../../config'
import bgImage from '../../../assets/breed-register-bg.png'
import CommonButton from '../../componets/CommonButton'

const handleNextPress = (breed: string): void => {
  // 犬種の登録
  if (auth.currentUser === null) { return }
  const ref = doc(db, 'users', auth.currentUser.uid)
  updateDoc(ref, {
    breed
  })
    .then(() => {
      router.push('/auth/pictureRegister')
    })
    .catch((error) => {
      Alert.alert('エラー', '犬種の登録に失敗しました。')
      console.error(error)
    })
}

const handleBackPress = (): void => {
  router.back()
}

const BreedRegister = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [breed, setBreed] = useState<string>('')
  return (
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
          <Text style={styles.title} allowFontScaling={false}>ワンちゃんの犬種</Text>
          <TextInput
            placeholder="犬種"
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType='name'
            value={breed}
            onChangeText={(text) => setBreed(text)}
            allowFontScaling={false}
          />
          <CommonButton
            label="次へ"
            onPress={() => handleNextPress(breed)}
          />
          <CommonButton
            label="戻る"
            style={{ backgroundColor: '#ACACAB', marginTop: 16 }}
            onPress={handleBackPress}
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

  export default BreedRegister
