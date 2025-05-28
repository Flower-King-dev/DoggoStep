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
        <Text style={styles.rewardItemText}>{text}</Text>
        <Text style={styles.rewardItemDesc}>{desc}</Text>
      </View>
      <TouchableOpacity
        style={[styles.rewardItemButton, style]}
        onPress={onPress}
        disabled={disabled}
      >
        <Text style={styles.rewardItemButtonLabel}>{buttonLabel}</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  rewardItem: {
    padding: 24,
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
    width: 72,
    height: 32,
    borderColor: '#919191',
    borderWidth: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  rewardItemButtonLabel: {
    fontSize: 16,
    lineHeight: 24
  }
})

export default RewardItem
