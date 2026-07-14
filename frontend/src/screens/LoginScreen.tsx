import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Text, Button } from '../components/ui';
import { Colors, Spacing, Radii, Typography } from '../theme/tokens';
import { useAuthStore } from '../hooks/useAuthStore';

type Step = 'phone' | 'code';

export default function LoginScreen() {
  const router = useRouter();
  const { sendCode, login, isLoading, error, clearError } = useAuthStore();

  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');

  async function handleSendCode() {
    clearError();
    try {
      await sendCode(phone);
      setStep('code');
    } catch {}
  }

  async function handleLogin() {
    clearError();
    try {
      await login(phone, code);
      router.replace('/');
    } catch {}
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.kav}
      >
        <View style={styles.container}>
          {/* Logo */}
          <View style={styles.logoArea}>
            <Text size="3xl" weight="medium" style={styles.logoText}>文章</Text>
            <Text size="base" variant="tertiary">好故事，在这里</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {step === 'phone' ? (
              <>
                <Text size="xs" variant="tertiary" style={styles.label}>手机号</Text>
                <TextInput
                  style={styles.input}
                  placeholder="请输入手机号"
                  placeholderTextColor={Colors.t2}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  maxLength={11}
                />
                <Button
                  loading={isLoading}
                  onPress={handleSendCode}
                  style={styles.btn}
                  disabled={phone.length !== 11}
                >
                  发送验证码
                </Button>
              </>
            ) : (
              <>
                <Text size="xs" variant="tertiary" style={styles.label}>
                  验证码已发送至 {phone}
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="请输入6位验证码"
                  placeholderTextColor={Colors.t2}
                  keyboardType="number-pad"
                  value={code}
                  onChangeText={setCode}
                  maxLength={6}
                  autoFocus
                />
                <Button
                  loading={isLoading}
                  onPress={handleLogin}
                  style={styles.btn}
                  disabled={code.length !== 6}
                >
                  登录 / 注册
                </Button>
                <TouchableOpacity
                  style={styles.backLink}
                  onPress={() => { setStep('phone'); setCode(''); }}
                >
                  <Text size="sm" variant="purple">← 修改手机号</Text>
                </TouchableOpacity>
              </>
            )}

            {error && (
              <Text size="sm" style={{ color: Colors.error, textAlign: 'center', marginTop: Spacing.sm }}>
                {error}
              </Text>
            )}
          </View>

          {/* Dev hint */}
          {__DEV__ && (
            <Text size="xs" variant="tertiary" style={styles.devHint}>
              开发模式：任意手机号 + 任意6位数字
            </Text>
          )}
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kav: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'center',
    gap: Spacing['2xl'],
  },
  logoArea: { alignItems: 'center', gap: Spacing.sm },
  logoText: { letterSpacing: -0.5 },
  form: { gap: Spacing.sm },
  label: { letterSpacing: 0.8, marginBottom: 4 },
  input: {
    backgroundColor: Colors.bg1,
    borderRadius: Radii.md,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: Typography.sizes.md,
    color: Colors.t0,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
    marginBottom: Spacing.sm,
  },
  btn: { marginTop: Spacing.xs },
  backLink: { alignItems: 'center', paddingVertical: Spacing.sm },
  devHint: { textAlign: 'center' },
});
