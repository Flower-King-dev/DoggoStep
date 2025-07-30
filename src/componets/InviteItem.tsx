import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { FontAwesome6, Fontisto } from "@expo/vector-icons"
import * as Linking from "expo-linking"

interface Props {
  inviteCode: string
}

const handleXPress = (inviteCode: string): void => {
  const tweetText = encodeURIComponent(`📢紹介キャンペーン中！${'\n'}${'\n'}毎日のわんこの散歩でポイントGET🐾${'\n'}${'\n'}今なら招待コードを使うと【ボーナスポイント】がもらえるよ🎉${'\n'}${'\n'}👇アプリDLして招待コードを入力${'\n'}【${inviteCode}】${'\n'}${'\n'}▼アプリはこちら${'\n'}https://apps.apple.com/jp/app/doggostep/id6747307229${'\n'}${'\n'}ポイントでおやつやグッズと交換できる！🍖🧸${'\n'}${'\n'}#犬の散歩`)
  const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`
  Linking.openURL(tweetUrl)
}
const handleInstaPress = (): void => {
  const instaUrl = `https://www.instagram.com/create/story/`
  Linking.openURL(instaUrl)
}
const handleLinePress = (inviteCode: string): void => {
  const lineText = encodeURIComponent(`📢紹介キャンペーン中！\n\n毎日のわんこの散歩でポイントGET🐾\n\n今なら招待コードを使うと【ボーナスポイント】がもらえるよ🎉\n\n👇アプリDLして招待コードを入力\n【${inviteCode}】\n\n▼アプリはこちら${'\n'}https://apps.apple.com/jp/app/doggostep/id6747307229${'\n'}${'\n'}ポイントでおやつやグッズと交換できる！🍖🧸\n\n#犬の散歩`)
  const lineUrl = `https://line.me/R/msg/text/?${lineText}`
  Linking.openURL(lineUrl)
}
const handleFacebookPress = (inviteCode: string): void => {
  const facebookText = encodeURIComponent(`📢紹介キャンペーン中！\n\n毎日のわんこの散歩でポイントGET🐾\n\n今なら招待コードを使うと【ボーナスポイント】がもらえるよ🎉\n\n👇アプリDLして招待コードを入力\n【${inviteCode}】\n\n▼アプリはこちら${'\n'}https://apps.apple.com/jp/app/doggostep/id6747307229${'\n'}${'\n'}ポイントでおやつやグッズと交換できる！🍖🧸\n\n#犬の散歩`)
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=&quote=${facebookText}`
  Linking.openURL(facebookUrl)
}

const InviteItem = (props: Props): React.JSX.Element => {
  const { inviteCode } = props
  return (
    <View style={styles.inviteItem}>
      <View style={styles.inviteItemInner}>
        <View>
          <Text style={styles.inviteItemText} allowFontScaling={false}>
            友達を招待
          </Text>
          <Text style={styles.inviteItemDesc} allowFontScaling={false}>
            1人につき1000ポイント
          </Text>
        </View>
        <View>
          <Text style={styles.inviteItemrightText} allowFontScaling={false}>
            {`code : ${inviteCode}`}
          </Text>
        </View>
      </View>
      <View style={styles.inviteItemIconInner}>
        <TouchableOpacity
          style={[styles.inviteItemIconBox, styles.x]}
          onPress={() => handleXPress(inviteCode)}
        >
          <FontAwesome6 name="x-twitter" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.inviteItemIconBox, styles.instagram]}
          onPress={handleInstaPress}
        >
          <Fontisto name="instagram" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.inviteItemIconBox, styles.line]}
          onPress={() => handleLinePress(inviteCode)}
        >
          <Fontisto name="line" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.inviteItemIconBox, styles.facebook]}
          onPress={() => handleFacebookPress(inviteCode)}
        >
          <Fontisto name="facebook" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  inviteItem: {
    padding: 24,
    borderBottomColor: '#919191',
    borderBottomWidth: 1
  },
  inviteItemInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24
  },
  inviteItemText: {
    fontSize: 16,
    lineHeight: 32,
    fontWeight: 'bold'
  },
  inviteItemDesc: {
    fontSize: 12,
    lineHeight: 24
  },
  inviteItemrightText: {
    fontSize: 16,
    lineHeight: 32,
    fontWeight: 'bold'
  },
  inviteItemIconInner: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  inviteItemIconBox: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16
  },
  x: {
    backgroundColor: '#222'
  },
  instagram: {
    backgroundColor: '#E1306C'
  },
  line: {
    backgroundColor: '#00C300'
  },
  facebook: {
    backgroundColor: '#1877F2'
  }
})

export default InviteItem
