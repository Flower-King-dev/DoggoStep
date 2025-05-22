import { Tabs } from "expo-router"
import { FontAwesome, FontAwesome5, Feather, Fontisto } from "@expo/vector-icons"

const TabLayout = (): React.JSX.Element => {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: "#F48C66",
      tabBarStyle: {
        height: 88,
        paddingTop: 8
      }
    }}>
      <Tabs.Screen
        name='home'
        options={{
          headerShown: false,
          title: "ホーム",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name='home' size={24} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name='reward'
        options={{
          headerShown: false,
          title: "ポイント",
          tabBarIcon: ({ color }) => (
            <FontAwesome name='star' size={24} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name='exchange'
        options={{
          headerShown: false,
          title: "交換",
          tabBarIcon: ({ color }) => (
            <Feather name='gift' size={24} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name='setting'
        options={{
          headerShown: false,
          title: "設定",
          tabBarIcon: ({ color }) => (
            <Fontisto name='player-settings' size={24} color={color} />
          )
        }}
      />
    </Tabs>
  )
}

export default TabLayout
