import { View, Text, Image, ImageBackground, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { doc, onSnapshot } from 'firebase/firestore'
import { useEffect, useState } from 'react'

import { db, auth } from '../../config'
import bgImage from '../../../assets/home-bg.png'
import profilePic from '../../../assets/profile-pic.png'
import Header from '../../componets/Header'
import RecordItem from '../../componets/RecordItem'
import CircleButton from '../../componets/CircleButton'
import { type UserData } from '../../types/userData'

const handlePress = (): void => {

}

const Home = (): React.JSX.Element => {
  const [userData, setUserData] = useState<UserData>({
    birthday: null,
    breed: '',
    calorieCount: 0,
    dailyCount: 5,
    dailyStepRewardCount: 0,
    dailyStepRewardDoneCount: 0,
    email: '',
    inviteCode: '',
    invitedBy: '',
    lastLogin: null,
    name: '',
    point: 0,
    profilePicture: '',
    sex: '',
    stepCount: 0,
    totalLoginCount: 0
  })
  useEffect(() => {
    if (auth.currentUser === null) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    const unsubscribe = onSnapshot(ref, (docSnap) => {
      if (docSnap.exists()) {
      const userData = docSnap.data() as UserData
      setUserData(userData)
      }
    })
    return unsubscribe
  }, [])
  console.log('userData', userData)
  return (
    <View style={styles.container}>

      <Header
        title='DoggoStep'
        rightText={`${userData.point.toLocaleString()} P`}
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
                source={userData.profilePicture ? { uri: userData.profilePicture } : profilePic}
                // 後ほど、画像を追加していない人向けにデフォルト画像を用意する
                style={styles.profilePicture}
              />
            </View>
            <View style={styles.profileTextBox}>
              <Text style={styles.profileText}>{userData.name}</Text>
              {userData.breed.length < 5 ?
                <Text style={styles.profileText}>{userData.breed}・{userData.sex}</Text>
                :
                <Text style={styles.profileText}>{userData.breed}{'\n'}{userData.sex}</Text>
              }
            </View>
          </View>

          <View>
            <RecordItem
              text={`歩数 : ${userData.stepCount.toLocaleString()}歩`}
              isButton
              buttonLabel='獲得画面へ'
              style={{ width: 104 }}
              onPress={() => router.push('/(tabs)/reward')}
            />
            <RecordItem
              text={`消費カロリー : ${userData.calorieCount.toLocaleString()}kcal`}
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
  profileText: {
    fontSize: 20,
    lineHeight: 24,
    marginBottom: 8
  },
  // profileinfo: {
  //   fontSize: 20,
  //   lineHeight: 24
  // },
  bottomContainer: {
    paddingVertical: 36,
    alignItems: 'center'
  }
})

export default Home
