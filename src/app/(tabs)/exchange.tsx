import { View, StyleSheet } from 'react-native'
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

      <View style={styles.itemContainer}>
        <ExchangeItem
          name='鹿ジャーキー'
          desc='ワンちゃんの健康にもいい鹿肉で作ったジャーキーです。'
          requirePoint={12000}
        />
        <ExchangeItem
          name='ドギーズアイランド2名様宿泊券'
          desc='ワンちゃんにとってのディズニーランドとも言えるドギーズアイランドの宿泊券です。この機会にご宿泊してみてください。'
          requirePoint={115000}
        />
        <ExchangeItem
          name='ワンちゃん用おやつセット'
          desc='人気のおやつを詰合せたセットです。日々のご褒美にどうぞ。'
          requirePoint={30000}
        />
      </View>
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
