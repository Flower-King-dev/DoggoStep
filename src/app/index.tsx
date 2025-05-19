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
        <View>
          <View>
            <Image />
          </View>
          <View>
            <Text>ユキ</Text>
            <Text>1歳・女の子</Text>
          </View>
        </View>

        <View>
          <View>
            <View>
              <Text>歩数 : 5,600歩</Text>
            </View>
            <View>
              <Text>GET</Text>
            </View>
          </View>

          <View>
            <View>
              <Text>消費カロリー : 100kcal</Text>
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
  }
})

export default Index
