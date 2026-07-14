import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Text, Button, Divider } from '../../src/components/ui';
import { Colors, Spacing } from '../../src/theme/tokens';
import { useAuthStore } from '../../src/hooks/useAuthStore';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  if (!user) {
    return (
      <Screen style={styles.center}>
        <Text variant="tertiary" style={{ marginBottom: Spacing.lg }}>登录后查看个人信息</Text>
        <Button onPress={() => router.push('/auth/login')}>登录 / 注册</Button>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text size="xl" weight="medium" style={{ color: Colors.purple }}>
            {user.nickname.charAt(0)}
          </Text>
        </View>
        <Text size="xl" weight="medium">{user.nickname}</Text>
        <Text size="sm" variant="tertiary">{user.phone}</Text>
      </View>

      <Divider />

      <View style={styles.menu}>
        {user.isAuthor ? (
          <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/author/publish')}>
            <Text size="base">发布作品</Text>
            <Text variant="tertiary">→</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/author/register')}>
            <Text size="base">成为作者</Text>
            <Text variant="tertiary">→</Text>
          </TouchableOpacity>
        )}
        <Divider />
        <TouchableOpacity style={styles.menuItem} onPress={logout}>
          <Text size="base" style={{ color: Colors.error }}>退出登录</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  header: { alignItems: 'center', paddingVertical: Spacing['2xl'], gap: Spacing.sm },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.purpleLt,
    borderWidth: 0.5,
    borderColor: Colors.purpleMd,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  menu: { paddingHorizontal: Spacing.lg },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
});
