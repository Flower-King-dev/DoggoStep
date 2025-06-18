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

const PrivacyPolicy = (): React.JSX.Element => {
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
        <Text style={styles.title} allowFontScaling={false}>プライバシーポリシー</Text>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第1条（取得する情報）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            当社は、ユーザーが本アプリを利用するにあたり、以下の情報を取得する場合があります。
          </Text>
          <View style={styles.listBox}>
            <Text style={styles.text} allowFontScaling={false}>
              1. アカウント情報（メールアドレス、ニックネームなど）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              2. ワンちゃんのプロフィール情報（名前、誕生日、性別、体重など）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              3. 位置情報（散歩のルート記録等のため）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              4. 歩数や活動量などのヘルスデータ（端末センサーから取得）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              5. 端末情報（OS、端末モデル、アプリバージョン等）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              6. 広告閲覧履歴およびポイント獲得履歴
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              7. Firebaseなどを用いた匿名の利用状況ログ（クラッシュレポート、利用時間など）
            </Text>
          </View>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第2条（情報の利用目的）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            取得した情報は、以下の目的で利用されます。
          </Text>
          <View style={styles.listBox}>
            <Text style={styles.text} allowFontScaling={false}>
              - 本アプリの提供および機能改善
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - ユーザーの歩行・活動履歴の記録・可視化
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - ポイント付与・商品交換サービスの提供
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - お問い合わせへの対応
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - 不正行為の防止
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - 広告配信の最適化（AdMob等の広告ネットワーク利用）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - 法令に基づく対応
            </Text>
          </View>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第3条（第三者提供）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            当社は、取得した個人情報を、以下の場合を除き第三者に提供しません。
          </Text>
          <View style={styles.listBox}>
            <Text style={styles.text} allowFontScaling={false}>
              - ユーザーの同意がある場合
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - 法令に基づき開示が求められた場合
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - 広告配信や分析のため、匿名化・統計化された情報を外部事業者に提供する場合
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - 商品交換サービスの提供に必要な範囲で、配送業者等に情報を提供する場合
            </Text>
          </View>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第4条（情報の管理）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            当社は、ユーザーの情報を適切に管理し、不正アクセス・漏洩・紛失・破壊・改ざん等の防止に努めます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第5条（外部サービスの利用）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            本アプリでは以下の外部サービスを使用しています。各サービスのプライバシーポリシーもあわせてご確認ください。
          </Text>
          <View style={styles.listBox}>
            <Text style={styles.text} allowFontScaling={false}>
              - Firebase（Google LLC）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - Google AdMob（Google LLC）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - Expo Location API（位置情報取得）
            </Text>
            <Text style={styles.text} allowFontScaling={false}>
              - Expo Device API（端末情報取得）
            </Text>
          </View>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第6条（情報の開示・訂正・削除）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            ユーザーは、自身の個人情報について、開示・訂正・削除を希望する場合、当社所定の方法により申請することができます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第7条（ポリシーの変更）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            本ポリシーの内容は、必要に応じて変更されることがあります。変更後のポリシーは、本アプリ内または当社指定のWebページ上に掲示された時点で効力を生じます。
          </Text>
        </View>
        <View style={styles.innerBox}>
          <Text style={styles.text} allowFontScaling={false}>
            第8条（お問い合わせ）
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            本ポリシーに関するお問い合わせは、以下の連絡先までご連絡ください。
          </Text>
        </View>
        <View style={styles.bottomBox}>
          <Text style={styles.text} allowFontScaling={false}>
            【Smart Site Works】
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            【info@smart-site-works.com】
          </Text>
          <Text style={styles.text} allowFontScaling={false}>
            制定日：2025年5月30日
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
  listBox: {
    marginTop: 24,
    paddingLeft: 8
  },
  bottomBox: {
    padding: 16,
    alignItems: 'flex-end'
  }
})

export default PrivacyPolicy
