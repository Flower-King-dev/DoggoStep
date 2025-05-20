import { View, Text, StyleSheet } from "react-native"

interface Props {
  text: string
  isButton: boolean
  buttonLabel?: string
}

const RecordItem = (props: Props): React.JSX.Element => {
  const { text, isButton, buttonLabel } = props
  return (
    <View style={styles.recordItem}>
      <View style={styles.recordItemInner}>
        <View>
          <Text style={styles.recordItemText}>{text}</Text>
        </View>
        {isButton ?
          <View style={styles.recordItemButton}>
            <Text style={styles.recordItemButtonLabel}>{buttonLabel}</Text>
          </View>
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
