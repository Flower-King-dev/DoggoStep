import { View, Text, StyleSheet, type ViewStyle } from 'react-native'

interface Props {
  label: string,
  style?: ViewStyle
}

const CommonButton = (props: Props): React.JSX.Element => {
  const { label, style } = props
  return (
    <View style={[styles.commonButton, style]}>
      <Text style={styles.commonButtonLabel}>{label}</Text>
    </View>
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
