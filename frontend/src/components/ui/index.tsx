import React from 'react';
import {
  Text as RNText,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Colors, Typography, Spacing, Radii } from '../../theme/tokens';

// ─── Text ─────────────────────────────────────────────────────────────────────

interface TextProps {
  children: React.ReactNode;
  style?: TextStyle;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'gold' | 'purple';
  size?: keyof typeof Typography.sizes;
  weight?: 'light' | 'regular' | 'medium';
  numberOfLines?: number;
}

export function Text({
  children,
  style,
  variant = 'primary',
  size = 'base',
  weight = 'regular',
  numberOfLines,
}: TextProps) {
  const colorMap = {
    primary: Colors.t0,
    secondary: Colors.t1,
    tertiary: Colors.t2,
    gold: Colors.gold,
    purple: Colors.purple,
  };

  const weightMap = {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
  };

  return (
    <RNText
      numberOfLines={numberOfLines}
      style={[
        {
          color: colorMap[variant],
          fontSize: Typography.sizes[size],
          fontWeight: weightMap[weight],
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps extends TouchableOpacityProps {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'outline-purple' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  style?: ViewStyle;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  style,
  ...props
}: ButtonProps) {
  const sizeStyles: Record<string, ViewStyle> = {
    sm: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
    md: { paddingHorizontal: Spacing.lg, paddingVertical: 11 },
    lg: { paddingHorizontal: Spacing.xl, paddingVertical: 13 },
  };

  const variantStyles: Record<string, ViewStyle> = {
    primary: { backgroundColor: Colors.t0, borderRadius: Radii.md },
    ghost: {
      backgroundColor: Colors.bg1,
      borderRadius: Radii.md,
      borderWidth: 0.5,
      borderColor: Colors.bg3,
    },
    'outline-purple': {
      backgroundColor: Colors.purpleLt,
      borderRadius: Radii.pill,
      borderWidth: 0.5,
      borderColor: Colors.purpleMd,
    },
    outline: {
      backgroundColor: Colors.transparent,
      borderRadius: Radii.md,
      borderWidth: 0.5,
      borderColor: Colors.bg3,
    },
  };

  const textColorMap: Record<string, string> = {
    primary: Colors.white,
    ghost: Colors.t1,
    'outline-purple': Colors.purple,
    outline: Colors.t1,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      {...props}
      style={[variantStyles[variant], sizeStyles[size], style]}
    >
      {loading ? (
        <ActivityIndicator color={textColorMap[variant]} size="small" />
      ) : (
        <RNText
          style={{
            color: textColorMap[variant],
            fontSize: Typography.sizes.md,
            fontWeight: '500',
            textAlign: 'center',
          }}
        >
          {children}
        </RNText>
      )}
    </TouchableOpacity>
  );
}

// ─── IconButton ───────────────────────────────────────────────────────────────

interface IconButtonProps extends TouchableOpacityProps {
  children: React.ReactNode;
  active?: boolean;
}

export function IconButton({ children, active = false, style, ...props }: IconButtonProps & { style?: ViewStyle }) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      {...props}
      style={[
        {
          width: 42,
          height: 42,
          borderRadius: Radii.md,
          borderWidth: 0.5,
          borderColor: active ? Colors.purpleMd : Colors.bg3,
          backgroundColor: active ? Colors.purpleLt : Colors.bg1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {children}
    </TouchableOpacity>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'purple' | 'gold' | 'neutral';
}

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  const styles = {
    purple: { bg: Colors.purpleLt, text: Colors.purple },
    gold: { bg: Colors.goldLt, text: Colors.gold },
    neutral: { bg: Colors.bg2, text: Colors.t1 },
  };
  const s = styles[variant];

  return (
    <View
      style={{
        backgroundColor: s.bg,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 3,
        borderRadius: Radii.pill,
      }}
    >
      <RNText style={{ fontSize: Typography.sizes.xs, color: s.text, fontWeight: '500' }}>
        {children}
      </RNText>
    </View>
  );
}

// ─── StatRow ──────────────────────────────────────────────────────────────────

interface StatRowProps {
  stats: { label: string; value: string | number }[];
}

export function StatRow({ stats }: StatRowProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: Colors.bg1,
        borderRadius: Radii.md,
        borderWidth: 0.5,
        borderColor: Colors.bg3,
        overflow: 'hidden',
      }}
    >
      {stats.map((s, i) => (
        <View
          key={s.label}
          style={{
            flex: 1,
            alignItems: 'center',
            paddingVertical: Spacing.sm,
            borderLeftWidth: i > 0 ? 0.5 : 0,
            borderLeftColor: Colors.bg3,
          }}
        >
          <RNText style={{ fontSize: 14, fontWeight: '500', color: Colors.t0 }}>
            {s.value}
          </RNText>
          <RNText style={{ fontSize: Typography.sizes.xs, color: Colors.t2, marginTop: 2 }}>
            {s.label}
          </RNText>
        </View>
      ))}
    </View>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────

export function Divider({ style }: { style?: ViewStyle }) {
  return (
    <View
      style={[{ height: 0.5, backgroundColor: Colors.bg3 }, style]}
    />
  );
}

// ─── Screen container ─────────────────────────────────────────────────────────

export function Screen({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <View style={[{ flex: 1, backgroundColor: Colors.bg }, style]}>
      {children}
    </View>
  );
}
