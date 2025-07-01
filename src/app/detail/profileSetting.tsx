import {
  View, Text, StyleSheet,
  TextInput, Platform, TouchableOpacity,
  Alert, Image, ScrollView
} from 'react-native'
import { useState, useEffect } from 'react'
import DropDownPicker from 'react-native-dropdown-picker'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import * as ImagePicker from 'expo-image-picker'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth, storage } from "../../config"
import Header from '../../componets/Header'
import CommonButton from '../../componets/CommonButton'
import { type UserData } from '../../types/userData'

// 画像をStorageにアップロードし、ダウンロードURLを返す
const uploadImageAsync = async (uri: string, uid: string): Promise<string> => {
  // 画像をblobに変換
  const response = await fetch(uri)
  const blob = await response.blob()
  // ファイル名をuid+timestampで一意に
  const filename = `profilePictures/${uid}_${Date.now()}`
  const ref = storageRef(storage, filename)
  await uploadBytes(ref, blob)
  const url = await getDownloadURL(ref)
  return url
}

const handleSavePress = async (
  image: string | null,
  name: string,
  breed: string,
  sex: string,
  birthday: Date
): Promise<void> => {
  if (auth.currentUser === null) return
  const uid = auth.currentUser.uid
  let imageUrl = image || ''
  let previousImageUrl: string | null = null

  // 現在のユーザーデータを取得して、古い画像URLを保持
  try {
    const userDoc = await getDoc(doc(db, 'users', uid))
    if (userDoc.exists()) {
      const userData = userDoc.data() as UserData
      previousImageUrl = userData.profilePicture || null
    }
  } catch (error) {
    console.error('ユーザーデータの取得に失敗:', error)
  }

  // 画像がローカルURIの場合のみアップロード
  if (image && !image.startsWith('https://')) {
    try {
      imageUrl = await uploadImageAsync(image, uid)
      // 新しい画像のアップロードが成功したら、古い画像を削除
      if (
        previousImageUrl &&
        previousImageUrl.startsWith('https://') &&
        !previousImageUrl.includes('default') // デフォルト画像は削除しない
      ) {
        try {
          // Firebase Storageのパスを抽出
          const matches = previousImageUrl.match(/\/o\/(profilePictures%2F[^?]+)/)
          if (matches && matches[1]) {
            const decodedPath = decodeURIComponent(matches[1])
            const oldImageRef = storageRef(storage, decodedPath)
            await deleteObject(oldImageRef) // Storageから画像を削除
          }
        } catch (deleteError) {
          console.error('古い画像の削除に失敗:', deleteError)
        }
      }
    } catch (error) {
      console.error('画像アップロード失敗:', error)
      Alert.alert('エラー', '画像のアップロードに失敗しました。')
      return
    }
  }

  const ref = doc(db, 'users', uid)
  updateDoc(ref, {
    profilePicture: imageUrl,
    name,
    breed,
    sex,
    birthday
  })
    .then(() => {
      router.back()
    })
    .catch((error) => {
      console.error('Error updating user data:', error)
      Alert.alert('エラー', 'プロフィールの更新に失敗しました。')
    })
}

const handleCancelPress = (): void => {
  router.back()
}

const ProfileSetting = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [name, setName] = useState<string>('')
  const [breed, setBreed] = useState<string>('')
  // 画像選択関連
  const [image, setImage] = useState<string | null>(null)
  // 性別の選択関連
  const [open, setOpen] = useState<boolean>(false)
  const [sex, setSex] = useState<string | null>(null)
  const [items, setItems] = useState([
    { label : '男の子', value: '男の子' },
    { label : '女の子', value: '女の子' }
  ])
  // 誕生日の選択関連
  const [isDatePickerVisible, setDatePickerVisible] = useState<boolean>(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const handleConfirmDate = (date: Date): void => {
    setSelectedDate(date)
    setDatePickerVisible(false)
  }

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

  useEffect(() => {
    if (auth.currentUser === null) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    getDoc(ref)
      .then((docRef) => {
        const remoteUserData = docRef.data() as UserData
        setImage(remoteUserData.profilePicture || null)
        setName(remoteUserData.name || '')
        setBreed(remoteUserData.breed || '')
        setSex(remoteUserData.sex || null)
        setSelectedDate(remoteUserData.birthday ?
          new Date(remoteUserData.birthday.seconds * 1000)
          :
          null
        )
      })
      .catch((error) => {
        console.error('Error fetching user data:', error)
      })
  }, [])

  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='プロフィール設定'
        leftText='キャンセル'
        isRightText={false}
        isLeftText
        onPress={handleCancelPress}
      />

      <ScrollView nestedScrollEnabled={true}>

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

        <View style={styles.profileInfoContainer}>
          <View style={styles.profileInfoEachBox}>
            <Text style={styles.profileInfoLabel} allowFontScaling={false}>名前</Text>
            <TextInput
              style={styles.profileInfoTextInput}
              autoCapitalize='none'
              value={name}
              onChangeText={(text) => setName(text)}
              allowFontScaling={false}
            />
          </View>
          <View style={styles.profileInfoEachBox}>
            <Text style={styles.profileInfoLabel} allowFontScaling={false}>犬種</Text>
            <TextInput
              style={styles.profileInfoTextInput}
              autoCapitalize='none'
              value={breed}
              onChangeText={(text) => setBreed(text)}
              allowFontScaling={false}
            />
          </View>
          <View style={styles.profileInfoEachBox}>
            <Text style={styles.profileInfoLabel} allowFontScaling={false}>性別</Text>
            <DropDownPicker
              open={open}
              value={sex}
              items={items}
              setOpen={setOpen}
              setValue={setSex}
              setItems={setItems}
              placeholder={sex || '性別を選択'}
              style={styles.profileInfoSexSelect}
            />
          </View>
          <View style={styles.profileInfoEachBox}>
            <Text style={styles.profileInfoLabel} allowFontScaling={false}>誕生日</Text>
            <TouchableOpacity
              style={styles.profileInfoDateSelectButton}
              onPress={() => setDatePickerVisible(true)}
            >
              <Text style={styles.profileInfoDateSelect} allowFontScaling={false}>
                {selectedDate ? selectedDate.toLocaleDateString() : '日付を選択'}
              </Text>
            </TouchableOpacity>
            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              mode='date'
              onConfirm={handleConfirmDate}
              onCancel={() => setDatePickerVisible(false)}
            />
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <CommonButton
            label='保存'
            style={{ marginBottom: 24}}
            onPress={() => handleSavePress(
              image || '',
              name,
              breed,
              sex || '',
              selectedDate || new Date()
            )}
          />
          <CommonButton
            label='キャンセル'
            style={{ backgroundColor: '#ACACAB' }}
            onPress={handleCancelPress}
          />
        </View>

      </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 32
  },
  imageContainer: {
    marginTop: 16,
    marginBottom: 16,
    alignItems: 'center'
  },
  imageButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center'
  },
  image : {
    width: 160,
    height: 160,
    borderRadius: 80
  },
  profileInfoContainer: {
    paddingHorizontal: 32
  },
  profileInfoEachBox: {
    marginBottom: 8,
    justifyContent: 'center'
  },
  profileInfoLabel: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    marginBottom: 8
  },
  profileInfoTextInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16
  },
  profileInfoSexSelect: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 8,
    paddingHorizontal: 16
  },
  profileInfoDateSelectButton:{
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center'
  },
  profileInfoDateSelect: {
    fontSize: 16
  },
  bottomContainer: {
    paddingTop: 16,
    alignItems: 'center'
  }
})

export default ProfileSetting
