import { Stack } from "expo-router"

const Layout = (): React.JSX.Element => {
  return (
    <Stack screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
    </Stack>
  )
}

export default Layout
