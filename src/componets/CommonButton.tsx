import {
  Text, TouchableOpacity, StyleSheet,
  type ViewStyle, type TextStyle
} from 'react-native'

interface Props {
  label: string
  style?: ViewStyle
  textStyle?: TextStyle
  onPress?: () => void
  disabled?: boolean
}

const CommonButton = (props: Props): React.JSX.Element => {
  const { label, style, textStyle, onPress } = props
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.commonButton, style]}
      disabled={props.disabled}
    >
      <Text style={[styles.commonButtonLabel, textStyle]} allowFontScaling={false}>
        {label}
      </Text>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  commonButton: {
    width: 160,
    height: 56,
    backgroundColor: '#F48C66',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  commonButtonLabel: {
    fontSize: 20,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#fff'
  }
})

export default CommonButton
