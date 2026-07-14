import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Text, Button } from '../../src/components/ui';
import { Colors, Spacing, Radii, Typography } from '../../src/theme/tokens';
import { useAuthStore } from '../../src/hooks/useAuthStore';

export default function RegisterAuthorScreen() {
  const router = useRouter();
  const { registerAsAuthor, isLoading } = useAuthStore();
  const [penName, setPenName] = useState('');
  const [bio, setBio] = useState('');

  async function handleRegister() {
    if (!penName.trim()) {
      Alert.alert('请填写笔名');
      return;
    }
    try {
      await registerAsAuthor(penName.trim(), bio.trim() || undefined);
      Alert.alert('成功', '你现在是作者了！', [
        { text: '去发布作品', onPress: () => router.replace('/author/publish') },
      ]);
    } catch (e: any) {
      Alert.alert('注册失败', e.message);
    }
  }

  return (
    <Screen>
      <View style={styles.nav}>
        <Text size="xl" variant="secondary" onPress={() => router.back()}>←</Text>
        <Text size="xl" weight="medium">成为作者</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.body}>
        <Text variant="tertiary" size="base" style={{ marginBottom: Spacing['2xl'] }}>
          填写你的创作信息，开始在文章发布作品
        </Text>
        <Text size="xs" variant="tertiary" style={styles.label}>笔名</Text>
        <TextInput
          style={styles.input}
          placeholder="你的笔名"
          placeholderTextColor={Colors.t2}
          value={penName}
          onChangeText={setPenName}
          maxLength={20}
        />
        <Text size="xs" variant="tertiary" style={styles.label}>简介（选填）</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="用一两句话介绍自己..."
          placeholderTextColor={Colors.t2}
          value={bio}
          onChangeText={setBio}
          multiline
          maxLength={200}
        />
        <Button loading={isLoading} onPress={handleRegister} disabled={!penName.trim()}>
          确认注册
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
  },
  body: { padding: Spacing.lg },
  label: { letterSpacing: 1.2, marginBottom: 7 },
  input: {
    backgroundColor: Colors.bg,
    borderRadius: Radii.md,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: Typography.sizes.md,
    color: Colors.t0,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
    marginBottom: 14,
  },
  textarea: { height: 80, textAlignVertical: 'top' },
});
