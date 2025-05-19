import { View, Text, Image, ImageBackground, StyleSheet } from 'react-native'

import bgImage from '../../assets/home-bg.png'
import profilePic from '../../assets/profile-pic.png'
import Header from '../componets/Header'
import CircleButton from '../componets/CircleButton'

const Index = (): React.JSX.Element => {
  return (
    <View style={styles.container}>

      <Header />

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
            <View style={styles.recordItem}>
              <View style={styles.recordItemInner}>
                <View>
                  <Text style={styles.recordItemText}>歩数 : 5,600歩</Text>
                </View>
                <View style={styles.recordItemButton}>
                  <Text style={styles.recordItemButtonLabel}>GET</Text>
                </View>
              </View>
            </View>

            <View style={styles.recordItem}>
              <View style={styles.recordItemInner}>
                <View>
                  <Text style={styles.recordItemText}>消費カロリー : 100kcal</Text>
                </View>
              </View>
            </View>

          </View>

          <View style={styles.bottomContainer}>
            <CircleButton>START</CircleButton>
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
  recordItem: {
    paddingVertical: 16,
    paddingHorizontal: 32
  },
  recordItemInner: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: '#919191',
    borderWidth: 1,
    borderRadius: 10
  },
  recordItemText: {
    fontSize: 16,
    lineHeight: 24
  },
  recordItemButton: {
    width: 72,
    height: 32,
    borderColor: '#919191',
    borderWidth: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  recordItemButtonLabel: {
    fontSize: 16,
    lineHeight: 24
  },
  bottomContainer: {
    paddingVertical: 36,
    alignItems: 'center'
  }
})

export default Index
