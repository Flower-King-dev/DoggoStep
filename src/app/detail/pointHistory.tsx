import { View, Text, FlatList, StyleSheet, Platform } from "react-native"
import { router } from "expo-router"
import { useEffect, useState } from "react"
import { collection, getDocs, orderBy, query } from "firebase/firestore"
import { Ionicons } from "@expo/vector-icons"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { db, auth } from "../../config"
import Header from "../../componets/Header"
import { type PointLog } from "../../types/pointLog"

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

const PointHistory = (): React.JSX.Element => {
  const insets = useSafeAreaInsets()
  const [pointLogs, setPointLogs] = useState<PointLog[]>([])
  useEffect(() => {
    if (auth.currentUser === null) return
    const pointRef = collection(db, `users/${auth.currentUser.uid}/pointLog`)
    // 例: ポイントログを一度だけ取得する（リアルタイイムではない）
    const fetchPointLogs = async () => {
      const q = query(pointRef, orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      const remotePointLogs: PointLog[] = []
      snapshot.forEach(doc => {
        const { point, createdAt, desc } = doc.data() as PointLog
        remotePointLogs.push({
          id: doc.id,
          point,
          createdAt,
          desc
        })
      })
      setPointLogs(remotePointLogs)
    }
    fetchPointLogs()
  }, [])

  return (
    <View style={[
      styles.container,
      // Androidのみ下部に安全マージンを追加
      Platform.OS === 'android' && { marginBottom: insets.bottom }
    ]}>
      <Header
        title='ポイントログ'
        leftText={backIcon()}
        isLeftText
        isRightText={false}
        onPress={handleBackPress}
      />
      <View style={styles.mainContainer}>
        <FlatList
          data={pointLogs}
          renderItem={({ item }) => (
            <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ccc' }}>
              <Text style={{ fontSize: 16 }} allowFontScaling={false}>{item.desc}</Text>
              <Text style={{ fontSize: 14, color: '#666' }} allowFontScaling={false}>
                {new Date(item.createdAt.toDate()).toLocaleString()}
              </Text>
              <Text style={{ fontSize: 16, color: item.point >= 0 ? 'green' : 'red' }} allowFontScaling={false}>
                {item.point >= 0 ? `+${item.point}` : item.point}
              </Text>
            </View>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  mainContainer: {
    flex: 1,
    paddingTop: 16,
    paddingBottom: 40
  }
})

export default PointHistory
