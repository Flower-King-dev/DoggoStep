import { View, Text, StyleSheet, ScrollView, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import Header from "../../componets/Header"

const backIcon = (): React.JSX.Element => {
  return (
    <Ionicons
      name='chevron-back'
      size={24}
      color='#FFFFFF'
    />
  )
}

const handleBackPress = (): void => {
  router.back()
}

const ExchangePolicy = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='DoggoStep'
        leftText={backIcon()}
        isLeftText
        isRightText={false}
        onPress={handleBackPress}
      />
      <ScrollView style={styles.mainContainer}>
        <Text style={styles.title} allowFontScaling={false}>
          ポイント交換に関するポリシー
        </Text>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            1. 商品との交換
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 利用者は、アプリ内で取得したポイントを、所定の条件に基づき商品と交換できます。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 商品は在庫がある場合に限り、順次発送されます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            2. 発送と配送
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 商品は交換申請完了後、商品の準備が完了次第、発送されます。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 配送は日本国内に限らせていただきます。離島など一部地域ではお届けに時間がかかる場合があります。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            3. キャンセル・返品・交換について
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - ポイント交換後のキャンセル・返品・交換は原則としてお受けしておりません。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 初期不良があった場合は、商品到着後【7日以内】にご連絡ください。確認の上、交換等の対応をさせていただきます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            4. その他注意事項
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 商品の写真や説明は、実際の商品と異なる場合があります。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 本ポリシーの内容は予告なく変更される場合があります。
          </Text>
        </View>
        <View style={styles.bottomBox}>
          <Text style={styles.text} allowFontScaling={false}>
            制定日：2025年5月30日
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            【Smart Site Works】
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  mainContainer: {
    flex: 1,
    paddingVertical: 32,
    paddingHorizontal: 16,
    marginBottom:32
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16
  },
  innerBox: {
    backgroundColor: '#F0F0F0',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
    marginBottom: 16
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8
  },
  bottomBox: {
    padding: 16,
    alignItems: 'flex-end'
  }
})

export default ExchangePolicy
