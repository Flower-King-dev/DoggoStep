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

const TermsOfService = (): React.JSX.Element => {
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
        <Text style={styles.title} allowFontScaling={false}>利用規約</Text>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            本利用規約（以下「本規約」といいます。）は、【Smart Site Works】（以下「当社」といいます。）が提供するスマートフォンアプリ【DoggoStep】（以下「本アプリ」といいます。）の利用に関する条件を定めるものです。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第1条（適用）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            本規約は、本アプリの利用に関する当社と利用者との間の権利義務関係を定めるものとし、利用者は本アプリを利用することで本規約に同意したものとみなされます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第2条（アカウント登録）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            利用者は、自己の責任において本アプリのアカウントを作成し、第三者による不正利用を防止する義務を負います。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第3条（ポイントと商品交換）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            1. 利用者は、本アプリ内で取得したポイントを、当社が定める方法に従い商品等と交換することができます。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            2. 現在はポイントには有効期限が設定されてないですが、当社の裁量により変更されることがあります。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            3. 商品との交換は、当社所定の在庫状況および条件に基づき提供されます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第4条（禁止事項）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            利用者は以下の行為を行ってはなりません：
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 不正な手段によるポイント取得
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 意図的に広告を繰り返し視聴してポイントを稼ぐ行為
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            - 当社または第三者に損害を与える行為 等
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第5条（免責事項）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            1. 商品の発送遅延、品切れ、破損等について、当社は故意または重過失がない限り責任を負いません。
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            2. 本アプリの内容は予告なく変更または終了することがあります。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第6条（準拠法および管轄）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            本規約は日本法に準拠し、本アプリに関する紛争は当社本店所在地を管轄する裁判所を第一審の専属的合意管轄裁判所とします。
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

export default TermsOfService
