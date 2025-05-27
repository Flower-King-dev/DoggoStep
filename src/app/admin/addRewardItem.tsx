import { Text, View, StyleSheet } from "react-native"

const AddRewardItem = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <Text>ここに報酬アイテム追加のUIを実装</Text>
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

export default AddRewardItem
