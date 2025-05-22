import { View, Text, TextInput, ImageBackground, StyleSheet } from 'react-native'
import { router } from 'expo-router'

import bgImage from '../../../assets/breed-register-bg.png'
import CommonButton from '../../componets/CommonButton'

const handleNextPress = (): void => {
  // 犬種の登録
  router.push('/auth/pictureRegister')
}

const handleBackPress = (): void => {
  router.back()
}

const BreedRegister = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={bgImage}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={styles.mainContainer}>
          <Text style={styles.title}>ワンちゃんの犬種</Text>
          <TextInput
            placeholder="犬種"
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType='name'
          />
          <CommonButton
            label="次へ"
            onPress={handleNextPress}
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
