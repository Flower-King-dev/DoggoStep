import { View, Text, StyleSheet } from 'react-native'

const Header = (): React.JSX.Element => {
  return (
    <View style={styles.header}>
      <View style={styles.headerInner}>
        <Text style={styles.headerTitle}>DoggoStep</Text>
        <Text style={styles.headerRight}>5,200 P</Text>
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
    bottom: 8,
    lineHeight: 24,
    color: '#fff',
    fontWeight: 'bold'
  }
})

export default Header
