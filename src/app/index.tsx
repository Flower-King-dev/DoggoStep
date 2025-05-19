import { View, Text, Image, StyleSheet } from 'react-native'

const Index = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <View>
        <View>
          <Text>DoggoStep</Text>
          <Text>ポイント</Text>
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})

export default Index
