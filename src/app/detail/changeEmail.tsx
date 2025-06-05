import { View, TextInput, Text, StyleSheet } from "react-native"

const ChangeEmail = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Change Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter new email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: "#333"
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: 16
  }
})

export default ChangeEmail
