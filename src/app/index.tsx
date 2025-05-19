import { View, Text, Image, StyleSheet } from 'react-native'

const Index = (): React.JSX.Element => {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <View style={styles.headerInner}>
          <Text style={styles.headerTitle}>DoggoStep</Text>
          <Text style={styles.headerRight}>ポイント</Text>
        </View>
      </View>

      <View>

        <View style={styles.profile}>
          <View style={styles.profilePictureBox}>
            <Image />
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
              <View style={styles.recordButtonContainer}>
                <Text style={styles.recordItemButton}>GET</Text>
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

        <View>
          <Text>Start</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  header: {
    backgroundColor: '#F48C66',
    height: 112,
    justifyContent: 'flex-end'
  },
  headerInner: {
    alignItems: 'center'
  },
  headerTitle: {
    marginBottom: 8,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#fff'
  },
  headerRight: {
    position: 'absolute',
    right: 16,
    bottom: 8,
    lineHeight: 24,
    color: '#fff'
  },
  profile: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 32
  },
  profilePictureBox: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#D9D9D9',
    marginRight: 40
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
  recordButtonContainer: {
    width: 72,
    height: 32,
    borderColor: '#919191',
    borderWidth: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  recordItemButton: {
    fontSize: 16,
    lineHeight: 24
  }
})

export default Index
