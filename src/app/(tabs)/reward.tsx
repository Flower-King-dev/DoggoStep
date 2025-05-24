import { View, StyleSheet } from "react-native"
import { router } from "expo-router"

import Header from "../../componets/Header"
import RewardItem from "../../componets/RewardItem"
import InviteItem from "../../componets/InviteItem"

const Reward = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <Header
        title='DoggoStep'
        rightText='5,200 P'
        isRightText
        isLeftText={false}
        onPress={() => router.push('/(tabs)/exchange')}
      />
      <View style={styles.listContainer}>
        <RewardItem
          text='累計ログイン : 3日目'
          desc='累計3日ログイン中'
          buttonLabel='GET'
        />
        <RewardItem
          text='CM視聴'
          desc='あと5回'
          buttonLabel='GET'
        />
        <RewardItem
          text='今日の歩数 : 5600歩'
          desc='あと11回'
          buttonLabel='GET'
        />
        <InviteItem />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  listContainer: {
    paddingHorizontal: 20
  }
})

export default Reward
