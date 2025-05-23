import { View, Text, Image, ImageBackground, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { doc, onSnapshot } from 'firebase/firestore'
import { useEffect } from 'react'

import { db, auth } from '../../config'
import bgImage from '../../../assets/home-bg.png'
import profilePic from '../../../assets/profile-pic.png'
import Header from '../../componets/Header'
import RecordItem from '../../componets/RecordItem'
import CircleButton from '../../componets/CircleButton'

const handlePress = (): void => {

}

const Home = (): React.JSX.Element => {
  useEffect(() => {
    if (auth.currentUser === null) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    const unsubscribe = onSnapshot(ref, (docSnap) => {
      if (docSnap.exists()) {
      const userData = docSnap.data()
      console.log('User name:', userData.name)
      // 必要に応じてsetStateなどでnameを保存
      }
    })
    return unsubscribe
  }, [])
  return (
    <View style={styles.container}>

      <Header
        title='DoggoStep'
        rightText='5,200 P'
        isRightText
        isLeftText={false}
        onPress={() => router.push('/(tabs)/exchange')}
      />

      <ImageBackground
        source={bgImage}
        style={styles.bg}
      >
        <View>

          <View style={styles.profile}>
            <View style={styles.profilePictureBox}>
              <Image
                source={profilePic}
                style={styles.profilePicture}
              />
            </View>
            <View style={styles.profileTextBox}>
              <Text style={styles.profileName}>ユキ</Text>
              <Text style={styles.profileAgeAndSex}>1歳・女の子</Text>
            </View>
          </View>

          <View>
            <RecordItem
              text='歩数 : 5600歩'
              isButton
              buttonLabel='獲得画面へ'
              style={{ width: 104 }}
              onPress={() => router.push('/(tabs)/reward')}
            />
            <RecordItem
              text='消費カロリー : 300kcal'
              isButton={false}
            />

          </View>

          <View style={styles.bottomContainer}>
            <CircleButton onPress={handlePress}>START</CircleButton>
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
  profile: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 32
  },
  profilePictureBox: {
    marginRight: 40
  },
  profilePicture: {
    width: 160,
    height: 160,
    borderRadius: 80
  },
  profileTextBox: {
    justifyContent: 'center'
  },
  profileName: {
    fontSize: 20,
    lineHeight: 24,
    marginBottom: 8
  },
  profileAgeAndSex: {
    fontSize: 20,
    lineHeight: 24
  },
  bottomContainer: {
    paddingVertical: 36,
    alignItems: 'center'
  }
})

export default Home
