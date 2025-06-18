import { View, Text, StyleSheet, type ViewStyle } from 'react-native'

interface Props {
  point: number
  style?: ViewStyle
}

const PointBox = (props: Props): React.JSX.Element => {
  const { point, style } = props
  return (
    <View style={[styles.container, style]}>
      <View style={styles.pointBox}>
        <View style={[styles.circle, styles.topLeft]} />
        <View style={[styles.circle, styles.topRight]} />
        <View style={[styles.circle, styles.bottomLeft]} />
        <View style={[styles.circle, styles.bottomRight]} />
        <View style={styles.pointBoxTextArea}>
          <Text style={styles.pointBoxText} allowFontScaling={false}>
            現在のポイント数
          </Text>
          <Text style={styles.pointBoxText} allowFontScaling={false}>
            {`${point.toLocaleString()} P`}
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 96,
    paddingBottom: 64,
    paddingHorizontal: 32
  },
  pointBox: {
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
  pointBoxTextArea: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  pointBoxText: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold'
  }
})

export default PointBox
