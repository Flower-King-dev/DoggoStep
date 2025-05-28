import { View, ScrollView, Text, StyleSheet } from "react-native"
import { router, useLocalSearchParams } from "expo-router"
import { Ionicons } from "@expo/vector-icons"

import Header from "../../componets/Header"
import PointBox from "../../componets/PointBox"
import CommonButton from "../../componets/CommonButton"

const backIcon = (): React.JSX.Element => {
  return (
    <Ionicons
      name='chevron-back'
      size={24}
      color='#FFFFFF'
    />
  )
}

const handlePress = (): void => {
  // ギフト交換処理
  router.back()
}

const handleBackPress = (): void => {
  router.back()
}

const GiftDetail = (): React.JSX.Element => {
  const { id } = useLocalSearchParams()
  console.log(`GiftDetail ID: ${id}`)
  return (
    <View style={styles.container}>
      <Header
        title='DoggoStep'
        leftText={backIcon()}
        isLeftText
        isRightText={false}
        onPress={handleBackPress}
      />
      <ScrollView>
        <PointBox style={{ paddingTop: 24, paddingBottom: 16 }} />

        <View style={styles.giftContainer}>
          <View style={styles.giftNameBox}>
            <Text style={styles.giftName}>●鹿ジャーキー</Text>
          </View>
          <View style={styles.giftPictureBox}>
            <Text style={styles.giftPicture}>写真</Text>
          </View>
          <ScrollView
            style={styles.giftDescBox}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            <Text style={styles.giftDesc}>
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
              商品の説明を詳しく書くエリア。
              テストのために長めに書いています。
            </Text>
          </ScrollView>
          <View style={styles.giftRequirePointBox}>
            <Text style={styles.giftRequirePoint}>必要ポイント : 12,000 P</Text>
          </View>
          <View style={styles.bottomContainer}>
            <CommonButton
              label='交換する'
              style={{
                shadowColor: '#000',
                shadowOpacity: 0.25,
                shadowOffset: {
                  width: 4,
                  height: 4
                },
                shadowRadius: 8,
                elevation: 4
              }}
              onPress={handlePress}
            />
          </View>
        </View>
      </ScrollView>

    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40
  },
  giftContainer: {
    paddingHorizontal: 32,
    paddingTop: 16
  },
  giftNameBox: {
    marginBottom: 16
  },
  giftName: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#F48C66'
  },
  giftPictureBox: {
    height: 160,
    backgroundColor: '#F48C66',
    marginBottom: 24,
    justifyContent: 'center',
    alignItems: 'center'
  },
  giftPicture: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#fff'
  },
  giftDescBox: {
    height: 176,
    marginBottom: 40,
    padding: 16,
    borderColor: '#F48C66',
    borderWidth: 1,
    borderRadius: 5
  },
  giftDesc: {
    fontSize: 12,
    lineHeight: 16
  },
  giftRequirePointBox: {
    marginBottom: 8,
    alignItems: 'center'
  },
  giftRequirePoint: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    color: 'red'
  },
  bottomContainer: {
    alignItems: 'center',
    marginBottom: 32
  }
})

export default GiftDetail
