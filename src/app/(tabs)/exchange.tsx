import { View, StyleSheet, FlatList } from 'react-native'
import { collection, onSnapshot, query } from 'firebase/firestore'
import { useState, useEffect } from 'react'

import { db } from '../../config'
import ExchangeItem from '../../componets/ExchangeItem'
import PointBox from '../../componets/PointBox'
import { type RewardItem } from '../../types/rewardItem'

const Exchange = (): React.JSX.Element => {
  const [rewardItems, setRewardItems] = useState<RewardItem[]>([])
  useEffect(() => {
    const ref = collection(db, 'rewardItems')
    const q = query(ref)
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const remoteRewardItems: RewardItem[] = []
      snapshot.forEach((doc) => {
        const { name, description, requirePoint, image } = doc.data()
        remoteRewardItems.push({
          id: doc.id,
          name,
          description,
          requirePoint,
          image
        })
      })
      setRewardItems(remoteRewardItems)
    })
    return unsubscribe
  }, [])
  return (
    <View style={styles.container}>
      <PointBox />
      <FlatList
        data={rewardItems}
        renderItem={({ item }) => <ExchangeItem rewardItem={item} />}
        style={styles.itemContainer}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  itemContainer: {
    paddingHorizontal: 32
  }
})

export default Exchange
