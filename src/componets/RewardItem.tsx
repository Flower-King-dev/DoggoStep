import {
  View, Text, TouchableOpacity, StyleSheet, type ViewStyle
} from "react-native"

interface Props {
  text: string
  desc: string
  buttonLabel: string
  style?: ViewStyle
  onPress?: () => void
  disabled?: boolean
}

const RewardItem = (props: Props): React.JSX.Element => {
  const { text, desc, buttonLabel, style, onPress, disabled } = props
  return (
    <View style={styles.rewardItem}>
      <View>
        <Text style={styles.rewardItemText} allowFontScaling={false}>{text}</Text>
        <Text style={styles.rewardItemDesc} allowFontScaling={false}>{desc}</Text>
      </View>
      <TouchableOpacity
        style={[styles.rewardItemButton, style]}
        onPress={onPress}
        disabled={disabled}
      >
        <Text style={styles.rewardItemButtonLabel} allowFontScaling={false}>
          {buttonLabel}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  rewardItem: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#919191',
    borderBottomWidth: 1
  },
  rewardItemText: {
    fontSize: 16,
    lineHeight: 32,
    fontWeight: 'bold'
  },
  rewardItemDesc: {
    fontSize: 12,
    lineHeight: 24
  },
  rewardItemButton: {
    width: 104,
    height: 56,
    borderColor: '#919191',
    borderWidth: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  rewardItemButtonLabel: {
    fontSize: 16,
    textAlign: 'center'
  }
})

export default RewardItem
