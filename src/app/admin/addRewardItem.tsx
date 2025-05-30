import {
  Text, View, StyleSheet,
  Alert, Platform, TouchableOpacity,
  Image, TextInput, ScrollView
} from "react-native"
import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { Feather } from '@expo/vector-icons'
import { addDoc, collection } from "firebase/firestore"
import { router } from 'expo-router'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'

import { db, storage } from '../../config'
import CommonButton from '../../componets/CommonButton'

const AddRewardItem = (): React.JSX.Element => {
  const [image, setImage] = useState<string | null>(null)
  const [name, setName] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [requirePoint, setRequirePoint] = useState<number>(0)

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

  const handlePress = (): void => {
    if (!name || !description || !requirePoint || !image) {
      Alert.alert('エラー', '全ての項目を入力してください。')
      return
    }

    const uploadAndSave = async () => {
      try {
      // 画像をStorageにアップロード
      const response = await fetch(image)
      const blob = await response.blob()
      const filename = `rewardImages/${Date.now()}_${Math.random().toString(36).slice(2)}.jpg`
      const imgRef = storageRef(storage, filename)
      await uploadBytes(imgRef, blob)
      // ダウンロードURL取得
      const downloadURL = await getDownloadURL(imgRef)
      // Firestoreに保存
      await addDoc(collection(db, 'rewardItems'), {
        name,
        description,
        requirePoint,
        image: downloadURL
      })
      Alert.alert('登録完了', '報酬アイテムが登録されました。')
      } catch (error) {
      Alert.alert('エラー', '報酬アイテムの登録に失敗しました。')
      console.error(error)
      }
    }

    uploadAndSave()
    router.replace('/(tabs)/setting')
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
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
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.infoEachBox}>
          <Text style={styles.infoLabel}>名前</Text>
          <TextInput
            style={styles.infoTextInput}
            placeholder='名前'
            autoCapitalize="none"
            value={name}
            onChangeText={(text) => setName(text)}
          />
        </View>
        <View style={styles.infoEachBox}>
          <Text style={styles.infoLabel}>説明文</Text>
          <TextInput
            style={[styles.infoTextInput, { height: 300, paddingVertical: 16 }]}
            placeholder='説明文'
            autoCapitalize="none"
            multiline
            textAlignVertical='top'
            value={description}
            onChangeText={(text) => setDescription(text)}
          />
        </View>
        <View style={styles.infoEachBox}>
          <Text style={styles.infoLabel}>必要ポイント数</Text>
          <TextInput
            style={styles.infoTextInput}
            placeholder='必要ポイント数'
            keyboardType='numeric'
            value={requirePoint.toString()}
            onChangeText={(text) => {
              const num = parseInt(text, 10)
              if (!isNaN(num)) {
                setRequirePoint(num)
              }
            }}
          />
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <CommonButton
          label='登録'
          onPress={handlePress}
          style={{ marginTop: 20 }}
        />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 64
  },
  imageContainer: {
    width: '100%',
    height: 200,
    marginTop: 160,
    alignItems: 'center',
    backgroundColor: '#f0f0f0'
  },
  imageButton: {
    width: 200,
    height: 200,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center'
  },
  image : {
    width: 200,
    height: 200
  },
  infoContainer: {
    paddingHorizontal: 32
  },
  infoEachBox: {
    marginBottom: 16,
    justifyContent: 'center'
  },
  infoLabel: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    marginBottom: 8
  },
  infoTextInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 8,
    paddingHorizontal: 16
  },
  buttonContainer: {
    paddingHorizontal: 32,
    marginTop: 24,
    alignItems: 'center'
  }

})

export default AddRewardItem
