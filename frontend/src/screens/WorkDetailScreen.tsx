import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, Text, Button, IconButton, StatRow, Divider } from '../components/ui';
import { Colors, Spacing, Radii } from '../theme/tokens';
import { fetchWorkById, fetchChapters, toggleLike, toggleCollect } from '../services/works.service';
import { Work, Chapter } from '../types';
import { formatCount, formatWords } from '../utils/format';

export default function WorkDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [work, setWork] = useState<Work | null>(null);
  const [chapters, setChapters] = useState<Omit<Chapter, 'content'>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) loadWork(id);
  }, [id]);

  async function loadWork(workId: string) {
    try {
      setLoading(true);
      const [w, chs] = await Promise.all([
        fetchWorkById(workId),
        fetchChapters(workId),
      ]);
      setWork(w);
      setChapters(chs);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLike() {
    if (!work) return;
    const newLiked = !work.isLiked;
    setWork((w) => w ? { ...w, isLiked: newLiked, likeCount: w.likeCount + (newLiked ? 1 : -1) } : w);
    try {
      await toggleLike(work.id, newLiked);
    } catch {
      // Revert on error
      setWork((w) => w ? { ...w, isLiked: work.isLiked, likeCount: work.likeCount } : w);
    }
  }

  async function handleCollect() {
    if (!work) return;
    const newCollected = !work.isCollected;
    setWork((w) => w ? { ...w, isCollected: newCollected, collectCount: w.collectCount + (newCollected ? 1 : -1) } : w);
    try {
      await toggleCollect(work.id, newCollected);
    } catch {
      setWork((w) => w ? { ...w, isCollected: work.isCollected, collectCount: work.collectCount } : w);
    }
  }

  function startReading() {
    if (!work) return;
    router.push(`/work/${work.id}/chapter/1`);
  }

  if (loading) {
    return <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={Colors.purple} />
    </Screen>;
  }

  if (error || !work) {
    return <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text variant="tertiary">{error ?? '加载失败'}</Text>
    </Screen>;
  }

  return (
    <Screen>
      {/* Back button */}
      <View style={styles.backRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text size="xl" variant="secondary">←</Text>
        </TouchableOpacity>
      </View>

      {/* Hero cover */}
      <View style={styles.cover}>
        <View style={styles.coverOrb} />
        <View style={styles.coverOrb2} />
        <View style={styles.coverTags}>
          {work.status === 'published' && work.type === 'novel' && (
            <View style={styles.tagHi}><Text size="xs" style={{ color: Colors.t0 }}>连载中</Text></View>
          )}
          {work.genres.map((g) => (
            <View key={g} style={styles.tagNormal}>
              <Text size="xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{g}</Text>
            </View>
          ))}
        </View>
        <Text size="2xl" weight="medium" style={styles.coverTitle}>{work.title}</Text>
        <Text size="xs" style={styles.coverSub}>
          已更 {work.chapterCount} 章 · {formatWords(work.totalWords)}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.body}>
          {/* Author row */}
          <View style={styles.authorRow}>
            <View style={styles.avatar}>
              <Text size="base" weight="medium" style={{ color: Colors.purple }}>
                {work.author?.penName?.charAt(0) ?? '作'}
              </Text>
            </View>
            <View>
              <Text size="base" weight="medium">{work.author?.penName}</Text>
              <Text size="xs" variant="tertiary">
                {formatCount(work.author?.totalFollowers ?? 0)} 关注者
              </Text>
            </View>
            <Button variant="outline-purple" size="sm" style={{ marginLeft: 'auto' }}>
              关注
            </Button>
          </View>

          <Divider style={{ marginBottom: 14 }} />

          {/* Actions */}
          <View style={styles.actions}>
            <Button style={{ flex: 1 }} onPress={startReading}>开始阅读</Button>
            <IconButton active={work.isLiked} onPress={handleLike}>
              <Text size="lg" style={{ color: work.isLiked ? Colors.purple : Colors.t1 }}>♡</Text>
            </IconButton>
            <IconButton active={work.isCollected} onPress={handleCollect}>
              <Text size="lg" style={{ color: work.isCollected ? Colors.gold : Colors.t1 }}>☆</Text>
            </IconButton>
            <IconButton>
              <Text size="lg" variant="secondary">↗</Text>
            </IconButton>
          </View>

          {/* Stats */}
          <StatRow
            stats={[
              { label: '浏览', value: formatCount(work.viewCount) },
              { label: '点赞', value: formatCount(work.likeCount) },
              { label: '收藏', value: formatCount(work.collectCount) },
              { label: '章节', value: work.chapterCount },
            ]}
          />

          {/* Description */}
          {work.description && (
            <Text
              size="sm"
              variant="secondary"
              style={styles.desc}
            >
              {work.description}
            </Text>
          )}

          {/* Chapter list */}
          <Text size="xs" variant="tertiary" style={styles.chapHd}>目录</Text>
          {chapters.map((ch) => (
            <TouchableOpacity
              key={ch.id}
              style={styles.chapRow}
              onPress={() => router.push(`/work/${work.id}/chapter/${ch.order}`)}
            >
              <Text size="base" numberOfLines={1} style={{ flex: 1 }}>{ch.title}</Text>
              <Text size="xs" variant="tertiary">{formatCount(ch.wordCount)}字</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backRow: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  cover: {
    height: 196,
    backgroundColor: Colors.heroBase,
    padding: 18,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  coverOrb: {
    position: 'absolute',
    right: -28,
    top: -28,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: Colors.heroOrb,
    opacity: 0.5,
  },
  coverOrb2: {
    position: 'absolute',
    right: 18,
    top: 18,
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.heroOrb2,
  },
  coverTags: { flexDirection: 'row', gap: 6, marginBottom: 8 },
  tagHi: {
    backgroundColor: Colors.goldMd,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  tagNormal: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  coverTitle: { color: Colors.white, letterSpacing: -0.5, marginBottom: 5 },
  coverSub: { color: 'rgba(255,255,255,0.4)' },
  body: { padding: Spacing.lg },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.purpleLt,
    borderWidth: 0.5,
    borderColor: Colors.purpleMd,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: { flexDirection: 'row', gap: 7, marginBottom: 14 },
  desc: { lineHeight: 22, marginVertical: 13 },
  chapHd: { letterSpacing: 1.5, marginBottom: 8 },
  chapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.bg3,
  },
});
