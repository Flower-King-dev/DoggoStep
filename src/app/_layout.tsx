import { Stack } from "expo-router"

const Layout = (): React.JSX.Element => {
  return (
    <Stack screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name='index' options={{ headerShown: false }} />
      <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
      <Stack.Screen name='auth' options={{ headerShown: false }} />
      <Stack.Screen name='detail' options={{ headerShown: false }} />
      <Stack.Screen name='bypass-test' options={{ headerShown: false }} />
      <Stack.Screen name='test-ads' options={{ headerShown: false }} />
      <Stack.Screen name='debug-routes' options={{ headerShown: false }} />
      <Stack.Screen name='simple-ad-test' options={{ headerShown: false }} />
    </Stack>
  )
}

export default Layout
