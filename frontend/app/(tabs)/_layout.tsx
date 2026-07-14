import { Tabs } from 'expo-router';
import { Colors } from '../../src/theme/tokens';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.bg,
          borderTopWidth: 0.5,
          borderTopColor: Colors.bg3,
          paddingBottom: 8,
          height: 58,
        },
        tabBarActiveTintColor: Colors.purple,
        tabBarInactiveTintColor: Colors.t2,
        tabBarLabelStyle: { fontSize: 10, letterSpacing: 0.4 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: '发现', tabBarIcon: () => null }}
      />
      <Tabs.Screen
        name="shelf"
        options={{ title: '书架', tabBarIcon: () => null }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: '我的', tabBarIcon: () => null }}
      />
    </Tabs>
  );
}
