import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

interface Props {
  title: string
  rightText?: string | React.JSX.Element
  leftText?: string | React.JSX.Element
  isRightText: boolean
  isLeftText: boolean
  onPress?: () => void
}

const Header = (props: Props): React.JSX.Element => {
  const {
    title, rightText, leftText, isRightText, isLeftText, onPress
  } = props
  return (
    <View style={styles.header}>
      <View style={styles.headerInner}>
        {isLeftText ?
          <TouchableOpacity style={styles.headerLeft} onPress={onPress}>
            <Text style={styles.headerLeftText} allowFontScaling={false}>
              {leftText}
            </Text>
          </TouchableOpacity>
          :
          <></>
        }
        {isRightText ?
          <TouchableOpacity style={styles.headerRight} onPress={onPress}>
            <Text style={styles.headerRightText} allowFontScaling={false}>
              {rightText}
            </Text>
          </TouchableOpacity>
          :
          <></>
        }
        <Text style={styles.headerTitle} allowFontScaling={false}>{title}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#F48C66',
    height: 112,
    justifyContent: 'flex-end'
  },
  headerInner: {
    alignItems: 'center'
  },
  headerLeft: {
    position: 'absolute',
    left: 16,
    bottom: 8
  },
  headerLeftText: {
    lineHeight: 24,
    color: '#fff',
    fontWeight: 'bold'
  },
  headerTitle: {
    marginBottom: 8,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#fff'
  },
  headerRight: {
    position: 'absolute',
    right: 16,
    bottom: 8
  },
  headerRightText: {
    lineHeight: 24,
    color: '#fff',
    fontWeight: 'bold'
  }
})

export default Header
