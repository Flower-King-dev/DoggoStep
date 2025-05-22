import {
  View, Text, TouchableOpacity,
  Image, StyleSheet, Alert
} from 'react-native'
import { Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { signOut } from 'firebase/auth'

import { auth } from '../../config'
import Header from '../../componets/Header'
import profilePic from '../../../assets/profile-pic.png'
import CommonButton from '../../componets/CommonButton'

const settingIcon = (): React.JSX.Element => {
  return (
    <Feather
      name='settings'
      size={24}
      color='#FFFFFF'
    />
  )
}

const handleLogoutPress = (): void => {
  // ログアウト処理
  signOut(auth)
    .then(() => {
      router.replace('/auth/login')
    })
    .catch(() => {
      Alert.alert('エラー', 'ログアウトに失敗しました。')
    })
}

const Setting = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <Header
        title='設定'
        rightText={settingIcon()}
        isRightText
        isLeftText={false}
      />
      <View style={styles.mainContainer}>

        <View style={styles.profileContainer}>
          <TouchableOpacity
            style={styles.profileBox}
            onPress={() => router.push('/detail/profileSetting')}
          >
            <View style={styles.profileTopBox}>
              <View style={styles.profilePictureBox}>
                <Image
                  source={profilePic}
                  style={styles.profilePicture}
                />
              </View>
              <View style={styles.profileTopRightBox}>
                <Text style={styles.profileTopRightText}>ユキ</Text>
                <Text style={styles.profileTopRightText}>1歳・女の子</Text>
              </View>
            </View>
            <View>
              <View style={styles.profileBottomBox}>
                <Text style={styles.profileBottomText}>誕生日</Text>
                <Text style={styles.profileBottomText}>2023/08/07</Text>
              </View>
              <View style={styles.profileBottomBox}>
                <Text style={styles.profileBottomText}>犬種</Text>
                <Text style={styles.profileBottomText}>柴犬</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomContainer}>
          <CommonButton
            label='ログアウト'
            style={{
              backgroundColor: '#fff',
              shadowColor: '#000',
              shadowOpacity: 0.25,
              shadowOffset: {
                width: 4,
                height: 4
              },
              shadowRadius: 8,
              elevation: 4
            }}
            textStyle={{ color: 'red' }}
            onPress={handleLogoutPress}
          />
        </View>

      </View>

    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#F48C66'
  },
  profileContainer: {
    padding: 32
  },
  profileBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 24,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowOffset: {
      width: 8,
      height: 8
    },
    shadowRadius: 10,
    elevation: 10
  },
  profileTopBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  profilePictureBox: {
    marginRight: 40
  },
  profilePicture: {
    width: 80,
    height: 80,
    borderRadius: 40
  },
  profileTopRightBox: {
    justifyContent: 'center'
  },
  profileTopRightText: {
    fontSize: 14,
    lineHeight: 24,
    fontWeight: 'bold'
  },
  profileBottomBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  profileBottomText: {
    fontSize: 14,
    lineHeight: 24,
    fontWeight: 'bold'
  },
  bottomContainer: {
    paddingVertical: 36,
    alignItems: 'center'
  }
})

export default Setting
