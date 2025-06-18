import {
  View, Text, TouchableOpacity,
  StyleSheet, type ViewStyle
} from "react-native"

interface Props {
  text: string
  isButton: boolean
  buttonLabel?: string,
  style?: ViewStyle,
  onPress?: () => void
}

const RecordItem = (props: Props): React.JSX.Element => {
  const { text, isButton, buttonLabel, style, onPress } = props
  return (
    <View style={styles.recordItem}>
      <View style={styles.recordItemInner}>
        <View>
          <Text style={styles.recordItemText} allowFontScaling={false}>
            {text}
          </Text>
        </View>
        {isButton ?
          <TouchableOpacity
            onPress={onPress}
            style={[styles.recordItemButton, style]}
          >
            <Text style={styles.recordItemButtonLabel} allowFontScaling={false}>
              {buttonLabel}
            </Text>
          </TouchableOpacity>
          :
          <></>
        }

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  recordItem: {
    paddingVertical: 16,
    paddingHorizontal: 32
  },
  recordItemInner: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: '#919191',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderRadius: 10
  },
  recordItemText: {
    fontSize: 16,
    lineHeight: 24
  },
  recordItemButton: {
    width: 72,
    height: 32,
    borderColor: '#919191',
    borderWidth: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  recordItemButtonLabel: {
    fontSize: 16,
    lineHeight: 24
  }
})

export default RecordItem
