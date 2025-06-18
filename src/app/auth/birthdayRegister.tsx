import { View, Text, TouchableOpacity, ImageBackground, StyleSheet, Alert, Platform } from 'react-native'
import { useState } from 'react'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { router } from 'expo-router'
import { doc, updateDoc } from 'firebase/firestore'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from '../../config'
import bgImage from '../../../assets/birthday-register-bg.png'
import CommonButton from '../../componets/CommonButton'

const handleNextPress = (birthday: Date): void => {
  // 誕生日の登録
  if (auth.currentUser === null) { return }
  const ref = doc(db, 'users', auth.currentUser.uid)
  updateDoc(ref, {
    birthday
  })
    .then(() => {
      router.push('/auth/breedRegister')
    })
    .catch((error) => {
      Alert.alert('エラー', '誕生日の登録に失敗しました。')
      console.error(error)
    })
}

const handleBackPress = (): void => {
  router.back()
}

const BirthdayRegister = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [isDatePickerVisible, setDatePickerVisible] = useState<boolean>(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const handleConfirmDate = (date: Date) => {
    setSelectedDate(date)
    setDatePickerVisible(false)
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
          <Text style={styles.title} allowFontScaling={false}>ワンちゃんの誕生日</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setDatePickerVisible(true)}
          >
            <Text style={styles.dateSelect} allowFontScaling={false}>
              {selectedDate ? selectedDate.toLocaleDateString() : '日付を選択'}
            </Text>
          </TouchableOpacity>
            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              mode='date'
              onConfirm={handleConfirmDate}
              onCancel={() => setDatePickerVisible(false)}
            />
          <CommonButton
            label="次へ"
            onPress={() => handleNextPress(selectedDate as Date)}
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
    dateButton: {
      height: 48,
      width: '100%',
      borderWidth: 1,
      borderColor: '#D9D9D9',
      borderRadius: 10,
      paddingHorizontal: 16,
      justifyContent: 'center',
      backgroundColor: '#fff',
      marginTop: 40,
      marginBottom: 40
    },
    dateSelect: {
      fontSize: 16
    }
  })

  export default BirthdayRegister
