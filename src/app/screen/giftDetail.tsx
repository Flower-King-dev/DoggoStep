import { View, StyleSheet } from "react-native"

import Header from "../../componets/Header"

const GiftDetail = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <Header
        title='DoggoStep'
        leftText='戻る'
        isLeftText
        isRightText={false}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})

export default GiftDetail
