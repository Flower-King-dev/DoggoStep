import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

interface Props {
  title: string
  rightText?: string | React.JSX.Element
  leftText?: string
  isRightText: boolean
  isLeftText: boolean
}

const Header = (props: Props): React.JSX.Element => {
  const { title, rightText, leftText, isRightText, isLeftText } = props
  return (
    <View style={styles.header}>
      <View style={styles.headerInner}>
        {isLeftText ?
          <TouchableOpacity style={styles.headerLeft}>
            <Text style={styles.headerLeftText}>{leftText}</Text>
          </TouchableOpacity>
          :
          <></>
        }
        {isRightText ?
          <TouchableOpacity style={styles.headerRight}>
            <Text style={styles.headerRightText}>{rightText}</Text>
          </TouchableOpacity>
          :
          <></>
        }
        <Text style={styles.headerTitle}>{title}</Text>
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
