import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Screen, Text, Button, Divider } from '../components/ui';
import { Colors, Spacing, Radii, Typography } from '../theme/tokens';
import { parseUploadFile, publishWork } from '../services/works.service';
import { Genre, ParsedChapter, WorkType } from '../types';

const ALL_GENRES: Genre[] = ['都市', '现实', '历史', '武侠', '玄幻', '悬疑', '言情', '科幻'];

export default function PublishScreen() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<WorkType>('short');
  const [genres, setGenres] = useState<Genre[]>([]);
  const [chapters, setChapters] = useState<ParsedChapter[] | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);
  const [publishing, setPublishing] = useState(false);

  function toggleGenre(g: Genre) {
    setGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
    );
  }

  async function handlePickFile() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'text/markdown',
          'text/plain',
        ],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;
      const file = result.assets[0];
      setFileName(file.name);
      setParsing(true);

      const parsed = await parseUploadFile({
        uri: file.uri,
        name: file.name,
        type: file.mimeType ?? 'application/octet-stream',
      });

      setChapters(parsed.chapters);
      setType(parsed.detectedType);
    } catch (e: any) {
      Alert.alert('解析失败', e.message);
    } finally {
      setParsing(false);
    }
  }

  async function handlePublish() {
    if (!title.trim()) {
      Alert.alert('请填写作品名称');
      return;
    }
    if (!chapters || chapters.length === 0) {
      Alert.alert('请先上传文件');
      return;
    }
    if (genres.length === 0) {
      Alert.alert('请至少选择一个类型标签');
      return;
    }

    try {
      setPublishing(true);
      const work = await publishWork({
        work: { title: title.trim(), description: description.trim() || undefined, type, genres },
        chapters,
      });
      router.replace(`/work/${work.id}`);
    } catch (e: any) {
      Alert.alert('发布失败', e.message);
    } finally {
      setPublishing(false);
    }
  }

  const totalWords = chapters?.reduce((s, c) => s + c.wordCount, 0) ?? 0;
  const canPublish = title.trim().length > 0 && chapters != null && genres.length > 0;

  return (
    <Screen>
      {/* Nav */}
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text size="xl" variant="secondary">✕</Text>
        </TouchableOpacity>
        <Text size="xl" weight="medium">发布作品</Text>
        <TouchableOpacity>
          <Text size="base" variant="gold">存草稿</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.body}>
          {/* Work type toggle */}
          <Text size="xs" variant="tertiary" style={styles.label}>作品类型</Text>
          <View style={styles.typeRow}>
            {(['short', 'novel'] as WorkType[]).map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.typeBtn, type === t && styles.typeBtnActive]}
                onPress={() => setType(t)}
              >
                <Text
                  size="base"
                  style={{ color: type === t ? Colors.gold : Colors.t2, fontWeight: type === t ? '500' : '400' }}
                >
                  {t === 'short' ? '短篇小说' : '长篇连载'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Title */}
          <Text size="xs" variant="tertiary" style={styles.label}>作品名称</Text>
          <TextInput
            style={styles.input}
            placeholder="输入作品名称"
            placeholderTextColor={Colors.t2}
            value={title}
            onChangeText={setTitle}
            maxLength={50}
          />

          {/* File upload */}
          <Text size="xs" variant="tertiary" style={styles.label}>上传文件</Text>
          <TouchableOpacity style={styles.uploadBox} onPress={handlePickFile}>
            <Text size="2xl" variant="tertiary" style={{ marginBottom: 6 }}>↑</Text>
            {parsing ? (
              <Text size="base" variant="secondary">解析中...</Text>
            ) : fileName ? (
              <>
                <Text size="base" variant="secondary">{fileName}</Text>
                <Text size="xs" variant="tertiary">
                  {chapters?.length} 章 · {totalWords.toLocaleString()} 字
                </Text>
              </>
            ) : (
              <>
                <Text size="base" variant="secondary">上传 Word 或 Markdown</Text>
                <Text size="xs" variant="tertiary">.docx · .md · .txt</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Chapter preview */}
          {chapters && chapters.length > 0 && (
            <View style={styles.chapterPreview}>
              <Text size="xs" variant="tertiary" style={styles.label}>章节预览</Text>
              {chapters.slice(0, 3).map((ch) => (
                <View key={ch.order} style={styles.chapterRow}>
                  <Text size="sm" numberOfLines={1} style={{ flex: 1 }}>{ch.title}</Text>
                  <Text size="xs" variant="tertiary">{ch.wordCount} 字</Text>
                </View>
              ))}
              {chapters.length > 3 && (
                <Text size="xs" variant="tertiary">... 共 {chapters.length} 章</Text>
              )}
            </View>
          )}

          {/* Genre tags */}
          <Text size="xs" variant="tertiary" style={styles.label}>类型标签</Text>
          <View style={styles.tagsRow}>
            {ALL_GENRES.map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.tag, genres.includes(g) && styles.tagActive]}
                onPress={() => toggleGenre(g)}
              >
                <Text
                  size="sm"
                  style={{ color: genres.includes(g) ? Colors.purple : Colors.t2 }}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Description */}
          <Text size="xs" variant="tertiary" style={styles.label}>简介</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="一句话介绍你的作品..."
            placeholderTextColor={Colors.t2}
            value={description}
            onChangeText={setDescription}
            multiline
            maxLength={200}
          />

          {/* Publish button */}
          <Button
            loading={publishing}
            onPress={handlePublish}
            disabled={!canPublish}
            style={[styles.publishBtn, !canPublish && styles.publishBtnDisabled]}
          >
            发布
          </Button>
        </View>

        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>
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
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.bg3,
  },
  body: { padding: Spacing.lg },
  label: { letterSpacing: 1.2, marginBottom: 7 },
  typeRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radii.md,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
    alignItems: 'center',
  },
  typeBtnActive: {
    backgroundColor: Colors.goldLt,
    borderColor: Colors.goldMd,
  },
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
  textarea: { height: 72, textAlignVertical: 'top' },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.bg3,
    borderRadius: Radii.md,
    padding: 20,
    alignItems: 'center',
    backgroundColor: Colors.bg1,
    marginBottom: 14,
    gap: 3,
  },
  chapterPreview: {
    backgroundColor: Colors.bg1,
    borderRadius: Radii.md,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
    padding: 12,
    marginBottom: 14,
    gap: 6,
  },
  chapterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.bg3,
  },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 14 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
  },
  tagActive: {
    backgroundColor: Colors.purpleLt,
    borderColor: Colors.purpleMd,
  },
  publishBtn: { marginTop: Spacing.xs },
  publishBtnDisabled: { opacity: 0.5 },
});
