import {
  View, Text, ImageBackground, Image, TouchableOpacity,
  StyleSheet, Alert, Platform
} from 'react-native'
import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
import { doc, updateDoc } from 'firebase/firestore'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth, storage } from '../../config'
import bgImage from '../../../assets/picture-register-bg.png'
import CommonButton from '../../componets/CommonButton'


const handleRegisterPress = async (profilePicture: string): Promise<void> => {
  // 画像登録
  if (auth.currentUser === null) { return }
  const ref = doc(db, 'users', auth.currentUser.uid)

  if (!profilePicture) {
    Alert.alert('エラー', '画像が選択されていません。')
    return
  }

  try {
    const response = await fetch(profilePicture)
    const blob = await response.blob()
    const imageRef = storageRef(storage, `profilePictures/${auth.currentUser.uid}.jpg`)

    await uploadBytes(imageRef, blob)
    const downloadURL = await getDownloadURL(imageRef)
    await updateDoc(ref, {
      profilePicture: downloadURL
    })
    router.replace('/(tabs)/home')
  } catch (error) {
    Alert.alert('エラー', '画像の登録に失敗しました。')
    console.error(error)
  }
}

const handleBackPress = (): void => {
  router.back()
}

const PictureRegister = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [image, setImage] = useState<string | null>(null)

  // 画像選択
  const pickImage = async () => {
    // 画像選択の権限を取得
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.getMediaLibraryPermissionsAsync()
      // 未許可ならリクエスト
      if (status !== 'granted') {
        const { status: newStatus } =
          await ImagePicker.requestMediaLibraryPermissionsAsync()
        if (newStatus !== 'granted') {
          Alert.alert('画像ライブラリへのアクセスが拒否されました。')
          return
        }
      }
    }
    // 許可されていれば、ピッカーを表示
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1
    })
    if (!result.canceled) {
      // 画像が選択された場合、stateに保存
      setImage(result.assets[0].uri)
    }
  }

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
          <Text style={styles.title} allowFontScaling={false}>ワンちゃんの写真</Text>
          <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
            {image ?
              <Image source={{ uri: image }} style={styles.image} />
              :
              <Feather
                name='camera'
                size={64}
                color='#FFFFFF'
              />
            }
          </TouchableOpacity>
          <CommonButton
            label="登録する"
            onPress={() => handleRegisterPress(image as string)}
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
      marginBottom: 40,
      textShadowColor: '#000000',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 1
    },
    imageButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(217, 217, 217, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40
  },
  image : {
    width: 160,
    height: 160,
    borderRadius: 80
  }
  })

  export default PictureRegister
