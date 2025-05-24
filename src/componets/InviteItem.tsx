import { View, Text, StyleSheet } from "react-native"

interface Props {
  inviteCode: string
}

const InviteItem = (props: Props): React.JSX.Element => {
  const { inviteCode } = props
  return (
    <View style={styles.inviteItem}>
      <View style={styles.inviteItemInner}>
        <View>
          <Text style={styles.inviteItemText}>友達を招待</Text>
          <Text style={styles.inviteItemDesc}>1人につき500ポイント</Text>
        </View>
        <View>
          <Text style={styles.inviteItemrightText}>{`code : ${inviteCode}`}</Text>
        </View>
      </View>
      <View style={styles.inviteItemIconInner}>
        <View style={styles.inviteItemIconBox}>
          <Text style={styles.inviteItemIcon}>X</Text>
        </View>
        <View style={styles.inviteItemIconBox}>
          <Text style={styles.inviteItemIcon}>I</Text>
        </View>
        <View style={styles.inviteItemIconBox}>
          <Text style={styles.inviteItemIcon}>L</Text>
        </View>
        <View style={styles.inviteItemIconBox}>
          <Text style={styles.inviteItemIcon}>M</Text>
        </View>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  inviteItem: {
    padding: 24,
    borderBottomColor: '#919191',
    borderBottomWidth: 1
  },
  inviteItemInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24
  },
  inviteItemText: {
    fontSize: 16,
    lineHeight: 32,
    fontWeight: 'bold'
  },
  inviteItemDesc: {
    fontSize: 12,
    lineHeight: 24
  },
  inviteItemrightText: {
    fontSize: 16,
    lineHeight: 32,
    fontWeight: 'bold'
  },
  inviteItemIconInner: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  inviteItemIconBox: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
    backgroundColor: 'gray'
  },
  inviteItemIcon: {
    fontSize: 16,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#fff'
  }
})

export default InviteItem
