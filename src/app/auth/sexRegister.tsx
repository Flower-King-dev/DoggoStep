import { View, Text, ImageBackground, StyleSheet, Alert, Platform } from 'react-native'
import { useState } from 'react'
import DropDownPicker from 'react-native-dropdown-picker'
import { router } from 'expo-router'
import { doc, updateDoc } from 'firebase/firestore'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from '../../config'
import bgImage from '../../../assets/sex-register-bg.png'
import CommonButton from '../../componets/CommonButton'

  const handleNextPress = (sex: string): void => {
    // 性別の登録
    if (auth.currentUser === null) { return }
    const ref = doc(db, 'users', auth.currentUser.uid)
    updateDoc(ref, {
      sex
    })
      .then(() => {
        router.push('/auth/birthdayRegister')
      })
      .catch((error) => {
        Alert.alert('エラー', '性別の登録に失敗しました。')
        console.error(error)
      })

  }
  const handleBackPress = (): void => {
    router.back()
  }

const SexRegister = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [open, setOpen] = useState<boolean>(false)
  const [value, setValue] = useState<string | null>(null)
  const [items, setItems] = useState([
    { label : '男の子', value: '男の子' },
    { label : '女の子', value: '女の子' }
  ])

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
          <Text style={styles.title} allowFontScaling={false}>ワンちゃんの性別</Text>
          <DropDownPicker
              open={open}
              value={value}
              items={items}
              setOpen={setOpen}
              setValue={setValue}
              setItems={setItems}
              placeholder='性別を選択'
              style={styles.select}
            />
          <CommonButton
            label="次へ"
            onPress={() => handleNextPress(value as string)}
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
    select: {
      height: 48,
      width: '100%',
      borderWidth: 1,
      borderColor: '#D9D9D9',
      borderRadius: 10,
      paddingHorizontal: 16,
      backgroundColor: '#fff',
      fontSize: 16,
      marginBottom: 40
    }
  })

  export default SexRegister
