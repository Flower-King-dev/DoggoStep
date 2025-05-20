import { View, Text, StyleSheet } from 'react-native'

import ExchangeItem from '../../componets/ExchangeItem'

const Exchange = (): React.JSX.Element => {
  return (
    <View style={styles.container}>
      <View style={styles.headContainer}>
        <View style={styles.headBox}>
          <View style={[styles.circle, styles.topLeft]} />
          <View style={[styles.circle, styles.topRight]} />
          <View style={[styles.circle, styles.bottomLeft]} />
          <View style={[styles.circle, styles.bottomRight]} />
          <View style={styles.headTextArea}>
            <Text style={styles.headText}>現在のポイント数</Text>
            <Text style={styles.headText}>5,200 P</Text>
          </View>
        </View>
      </View>

      <View>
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
    flex: 1,
    paddingHorizontal: 32
  },
  headContainer: {
    paddingTop: 96,
    paddingBottom: 72
  },
  headBox: {
    position: 'relative',
    height: 200,
    backgroundColor: '#EAEAEA',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#F48C66',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: {
      width: 8,
      height: 8
    },
    shadowRadius: 8,
    elevation: 8
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F48C66',
    position: 'absolute'
  },
  topLeft: {
    top: 16,
    left: 16
  },
  topRight: {
    top: 16,
    right: 16
  },
  bottomLeft: {
    bottom: 16,
    left: 16
  },
  bottomRight: {
    bottom: 16,
    right: 16
  },
  headTextArea: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  headText: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold'
  }
})

export default Exchange
