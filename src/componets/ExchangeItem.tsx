import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native'
import { Link } from 'expo-router'

import { type RewardItem } from '../types/rewardItem'

interface Props {
  rewardItem: RewardItem
}

const ExchangeItem = (props: Props): React.JSX.Element => {
  const { rewardItem } = props
  const { name, description, requirePoint, image } = rewardItem
  return (
    <Link
      href={{ pathname: '/detail/giftDetail', params: { id: rewardItem.id } }}
      asChild
    >
      <TouchableOpacity style={styles.exchangeItem}>
        <View style={styles.exchangeItemPictureBox}>
          <Image source={{ uri: image }} style={styles.exchangeItemPicture} />
        </View>
        <View>
          <View style={styles.exchangeItemTextBox}>
            <Text
              style={styles.exchangeItemName}
              ellipsizeMode='tail'
              numberOfLines={1}
              allowFontScaling={false}
            >
              {name}
            </Text>
            <Text
              style={styles.exchangeItemDesc}
              ellipsizeMode='tail'
              numberOfLines={2}
              allowFontScaling={false}
            >
              {description}
            </Text>
          </View>
        </View>
        <View style={styles.exchangeItemRequirePointBox}>
          <Text style={styles.exchangeItemRequirePoint} allowFontScaling={false}>
            {requirePoint.toLocaleString()} P
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  )
}

const styles = StyleSheet.create({
  exchangeItem: {
    position: 'relative',
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#F48C66',
    borderRadius: 10,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowRadius: 4,
    elevation: 4
  },
  exchangeItemPictureBox: {
    width: 80,
    height: 80,
    backgroundColor: '#D9D9D9',
    marginRight: 24
  },
  exchangeItemPicture: {
    width: 80,
    height: 80
  },
  exchangeItemTextBox: {
    width: 216
  },
  exchangeItemName: {
    fontSize: 18,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },
  exchangeItemDesc: {
    width: '90%',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF'
  },
  exchangeItemRequirePointBox: {
    position: 'absolute',
    right: 16,
    bottom: 8
  },
  exchangeItemRequirePoint: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 'bold',
    color: '#FFFFFF'
  }
})

export default ExchangeItem
