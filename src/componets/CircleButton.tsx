import { Text, TouchableOpacity, StyleSheet } from "react-native"

interface Props {
  children: string
  onPress?: () => void
}

const CircleButton = (props: Props): React.JSX.Element => {
  const { children, onPress } = props
  return (
    <TouchableOpacity onPress={onPress} style={styles.circleButton}>
      <Text style={styles.circleButtonLabel} allowFontScaling={false}>
        {children}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  circleButton: {
    width: 184,
    height: 184,
    borderRadius: 92,
    backgroundColor: '#F48C66',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: .25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8
  },
  circleButtonLabel: {
    color: '#fff',
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: 2,
    fontWeight: 'bold'
  }
})

export default CircleButton
