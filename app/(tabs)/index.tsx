import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { EditorMedia, EditorRecipe } from "../../core/editor-model";
import { createVariationRecipe, recipeSummary } from "../../core/variation-engine";

type Format = "vertical" | "horizontal" | "square";
type Template = "flash" | "editorial" | "impact";
type MediaItem = EditorMedia;

const PROJECT_STORAGE_KEY = "vdvox-motion-studio:editor-project";

const FORMATS: Array<{ id: Format; label: string; ratio: string }> = [
  { id: "vertical", label: "Vertical", ratio: "9:16" },
  { id: "horizontal", label: "Horizontal", ratio: "16:9" },
  { id: "square", label: "Quadrado", ratio: "1:1" },
];

const TEMPLATES: Array<{ id: Template; label: string; detail: string }> = [
  { id: "flash", label: "Flash de jogo", detail: "Ritmo rápido" },
  { id: "editorial", label: "Editorial clean", detail: "Mais elegante" },
  { id: "impact", label: "Impacto rápido", detail: "Mais energia" },
];

export default function HomeScreen() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [format, setFormat] = useState<Format>("vertical");
  const [duration, setDuration] = useState(25);
  const [template, setTemplate] = useState<Template>("flash");
  const [isPicking, setIsPicking] = useState(false);
  const [recipe, setRecipe] = useState<EditorRecipe>(() => createVariationRecipe([], "flash"));
  const [recipeHistory, setRecipeHistory] = useState<EditorRecipe[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(PROJECT_STORAGE_KEY)
      .then((stored) => {
        if (!stored) return;
        const project = JSON.parse(stored);
        if (Array.isArray(project.media)) setMedia(project.media);
        if (project.format) setFormat(project.format);
        if (project.duration) setDuration(project.duration);
        if (project.template) setTemplate(project.template);
        if (project.recipe) setRecipe(project.recipe);
        if (Array.isArray(project.recipeHistory)) setRecipeHistory(project.recipeHistory);
      })
      .catch(() => undefined)
      .finally(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify({
      media,
      format,
      duration,
      template,
      recipe,
      recipeHistory: [...recipeHistory, recipe].slice(-20),
      updatedAt: new Date().toISOString(),
    })).catch(() => undefined);
  }, [duration, format, isHydrated, media, recipe, recipeHistory, template]);

  const formatInfo = FORMATS.find((item) => item.id === format) ?? FORMATS[0];
  const mediaLabel = media.length === 0 ? "Adicione momentos" : `${media.length} ${media.length === 1 ? "ficheiro" : "ficheiros"}`;
  const progress = Math.min(100, 12 + media.length * 14);
  const estimatedContent = Math.max(1, duration - 4.3).toFixed(1);

  const previewSize = useMemo(() => {
    if (format === "horizontal") return { width: 250, height: 142 };
    if (format === "square") return { width: 210, height: 210 };
    return { width: 178, height: 270 };
  }, [format]);

  async function pickMedia() {
    setIsPicking(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images", "videos"],
        allowsMultipleSelection: true,
        quality: 1,
        selectionLimit: 30,
      });
      if (result.canceled) return;
      const selected: MediaItem[] = result.assets.map((asset, index) => ({
        id: `${asset.assetId ?? asset.uri}-${index}`,
        uri: asset.uri,
        type: asset.type === "video" ? "video" : "image",
        name: asset.fileName ?? `momento-${index + 1}`,
        duration: asset.duration ?? undefined,
      }));
      setMedia((current) => [...current, ...selected]);
    } catch {
      Alert.alert("Não foi possível importar", "Verifique a permissão de acesso às fotografias e vídeos do dispositivo.");
    } finally {
      setIsPicking(false);
    }
  }

  function removeMedia(id: string) {
    setMedia((current) => current.filter((item) => item.id !== id));
  }

  function regenerateRecipe() {
    const next = createVariationRecipe(media, template, [...recipeHistory, recipe]);
    setRecipeHistory((current) => [...current, recipe].slice(-20));
    setRecipe(next);
  }

  function exportProject() {
    if (!media.length) {
      Alert.alert("Adicione media primeiro", "Escolha fotografias ou vídeos para preparar o Reel.");
      return;
    }
    Alert.alert(
      "Projeto preparado",
      `O Reel ${formatInfo.ratio} com ${media.length} ficheiros está pronto para a etapa de exportação local.`,
      [{ text: "Continuar" }],
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topbar}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>V</Text></View>
            <View>
              <Text style={styles.brand}>VDVOX MOTION</Text>
              <Text style={styles.brandSub}>STUDIO · ANDROID</Text>
            </View>
          </View>
          <View style={styles.status}><View style={styles.statusDot} /><Text style={styles.statusText}>LOCAL</Text></View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.eyebrow}>NOVO PROJETO</Text>
          <Text style={styles.title}>Resumo de jogo</Text>
          <Text style={styles.subtitle}>Transforme os melhores momentos da sua galeria num Reel com ritmo.</Text>
        </View>

        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <Text style={styles.sectionLabel}>PRÉ-VISUALIZAÇÃO</Text>
            <Text style={styles.previewMeta}>{formatInfo.ratio} · {duration}s</Text>
          </View>
          <View style={styles.previewStage}>
            <View style={[styles.previewCanvas, { width: previewSize.width, height: previewSize.height }]}>
              {media[0]?.type === "image" ? <Image source={{ uri: media[0].uri }} style={StyleSheet.absoluteFill} resizeMode="cover" /> : null}
              <View style={styles.previewShade} />
              <View style={styles.previewTag}><Text style={styles.previewTagText}>{media.length ? "MOMENTO REAL" : "CAPA DO REEL"}</Text></View>
              <View style={styles.previewBottom}>
                <View style={styles.previewAccent} />
                <Text style={styles.previewHeadline}>{media.length ? "MOMENTOS QUE FICAM" : "ADICIONE MEDIA"}</Text>
                <Text style={styles.previewUrl}>VDVOX MOTION STUDIO</Text>
              </View>
            </View>
          </View>
          <View style={styles.timeline}><View style={[styles.timelineProgress, { width: `${progress}%` }]} /><View style={[styles.playhead, { left: `${progress}%` }]} /></View>
          <View style={styles.timelineLabels}><Text>00:00</Text><Text>00:{String(duration).padStart(2, "0")}</Text></View>
        </View>

        <Pressable onPress={pickMedia} style={({ pressed }) => [styles.importButton, pressed && styles.pressed]}>
          <View style={styles.importIcon}><Text style={styles.importIconText}>＋</Text></View>
          <View style={styles.importCopy}><Text style={styles.importTitle}>{isPicking ? "A abrir galeria…" : "Adicionar media"}</Text><Text style={styles.importDescription}>Fotografias e vídeos do dispositivo</Text></View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        {media.length > 0 ? (
          <View style={styles.mediaSection}>
            <View style={styles.sectionHeader}><Text style={styles.sectionLabel}>MEDIA DO PROJETO</Text><Text style={styles.count}>{media.length}/30</Text></View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.mediaRail}>
              {media.map((item, index) => (
                <View key={item.id} style={styles.mediaItem}>
                  {item.type === "image" ? <Image source={{ uri: item.uri }} style={styles.mediaThumb} resizeMode="cover" /> : <View style={[styles.mediaThumb, styles.videoThumb]}><Text style={styles.videoLabel}>VÍDEO</Text><Text style={styles.videoIndex}>{index + 1}</Text></View>}
                  <Pressable onPress={() => removeMedia(item.id)} style={styles.removeButton}><Text style={styles.removeText}>×</Text></Pressable>
                  <Text numberOfLines={1} style={styles.mediaName}>{item.name}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        ) : null}

        <View style={styles.panel}>
          <View style={styles.sectionHeader}><Text style={styles.sectionLabel}>FORMATO DE SAÍDA</Text><Text style={styles.count}>{formatInfo.ratio}</Text></View>
          <View style={styles.choiceRow}>{FORMATS.map((item) => <Pressable key={item.id} onPress={() => setFormat(item.id)} style={[styles.choice, format === item.id && styles.choiceActive]}><Text style={[styles.choiceTitle, format === item.id && styles.choiceTitleActive]}>{item.label}</Text><Text style={[styles.choiceDetail, format === item.id && styles.choiceDetailActive]}>{item.ratio}</Text></Pressable>)}</View>
        </View>

        <View style={styles.panel}>
          <View style={styles.sectionHeader}><Text style={styles.sectionLabel}>DURAÇÃO</Text><Text style={styles.count}>{duration}s</Text></View>
          <View style={styles.durationRow}>{[20, 25, 30].map((value) => <Pressable key={value} onPress={() => setDuration(value)} style={[styles.durationChoice, duration === value && styles.durationActive]}><Text style={[styles.durationText, duration === value && styles.durationTextActive]}>{value}s</Text></Pressable>)}</View>
          <Text style={styles.helper}>Introdução 1.8s · Conteúdo {estimatedContent}s · Finalização 2.5s</Text>
        </View>

        <View style={styles.panel}>
          <View style={styles.sectionHeader}><Text style={styles.sectionLabel}>TEMPLATE</Text><Text style={styles.count}>ESTILO</Text></View>
          {TEMPLATES.map((item) => <Pressable key={item.id} onPress={() => setTemplate(item.id)} style={[styles.templateRow, template === item.id && styles.templateActive]}><View style={[styles.templateSwatch, item.id === "flash" ? styles.swatchLime : item.id === "impact" ? styles.swatchRed : styles.swatchWhite]} /><View style={styles.templateCopy}><Text style={styles.templateTitle}>{item.label}</Text><Text style={styles.templateDetail}>{item.detail}</Text></View><Text style={[styles.radio, template === item.id && styles.radioActive]}>{template === item.id ? "●" : "○"}</Text></Pressable>)}
        </View>

        <View style={styles.recipeCard}>
          <View style={styles.recipeIcon}><Text style={styles.recipeSpark}>✦</Text></View>
          <View style={styles.recipeCopy}>
            <Text style={styles.recipeTitle}>Receita inteligente</Text>
            <Text style={styles.recipeText}>{recipeSummary(recipe)}</Text>
            <Text style={styles.recipeMeta}>Memória local · {recipeHistory.length} receitas analisadas</Text>
          </View>
          <Pressable onPress={regenerateRecipe} style={styles.recipeButton}><Text style={styles.recipeButtonText}>NOVA</Text></Pressable>
        </View>

        <Pressable onPress={exportProject} style={({ pressed }) => [styles.exportButton, pressed && styles.pressed]}><Text style={styles.exportText}>Preparar exportação</Text><Text style={styles.exportArrow}>↗</Text></Pressable>
        <Text style={styles.footerNote}>Os ficheiros permanecem no dispositivo. Nenhuma media é enviada nesta fase.</Text>
      </ScrollView>
      <View style={styles.bottomBar}><View style={styles.bottomItem}><Text style={styles.bottomActiveIcon}>⌂</Text><Text style={styles.bottomActive}>Editor</Text></View><View style={styles.bottomItem}><Text style={styles.bottomIcon}>▱</Text><Text style={styles.bottomText}>Projetos</Text></View><View style={styles.bottomItem}><Text style={styles.bottomIcon}>⚙</Text><Text style={styles.bottomText}>Ajustes</Text></View></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#071016" },
  content: { paddingHorizontal: 18, paddingBottom: 118, gap: 14 },
  topbar: { minHeight: 64, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandMark: { width: 34, height: 34, borderRadius: 10, backgroundColor: "#c8ff00", alignItems: "center", justifyContent: "center", transform: [{ rotate: "-8deg" }] },
  brandMarkText: { color: "#071016", fontSize: 22, fontWeight: "900" },
  brand: { color: "#f8fafc", fontSize: 14, fontWeight: "900", letterSpacing: 1.3 },
  brandSub: { color: "#8da0ad", fontSize: 9, fontWeight: "700", letterSpacing: 1.5, marginTop: 2 },
  status: { flexDirection: "row", alignItems: "center", gap: 6, borderWidth: 1, borderColor: "#21333e", borderRadius: 20, paddingHorizontal: 9, paddingVertical: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#c8ff00" },
  statusText: { color: "#8da0ad", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  titleBlock: { paddingTop: 4, paddingBottom: 4 },
  eyebrow: { color: "#c8ff00", fontSize: 10, fontWeight: "900", letterSpacing: 2 },
  title: { color: "#f8fafc", fontSize: 31, fontWeight: "900", letterSpacing: -1, marginTop: 5 },
  subtitle: { color: "#8da0ad", fontSize: 14, lineHeight: 20, marginTop: 5, maxWidth: 340 },
  previewCard: { backgroundColor: "#101a22", borderRadius: 22, borderWidth: 1, borderColor: "#1c2b35", padding: 14 },
  previewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionLabel: { color: "#8da0ad", fontSize: 10, fontWeight: "900", letterSpacing: 1.5 },
  previewMeta: { color: "#c8ff00", fontSize: 11, fontWeight: "800" },
  previewStage: { minHeight: 286, alignItems: "center", justifyContent: "center", backgroundColor: "#0a141b", borderRadius: 15, overflow: "hidden" },
  previewCanvas: { backgroundColor: "#17252e", borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: "#334750", justifyContent: "space-between" },
  previewShade: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(2,7,10,0.48)" },
  previewTag: { margin: 12, alignSelf: "flex-start", backgroundColor: "rgba(7,16,22,0.8)", borderRadius: 5, paddingHorizontal: 7, paddingVertical: 5 },
  previewTagText: { color: "#c8ff00", fontSize: 8, fontWeight: "900", letterSpacing: 1 },
  previewBottom: { padding: 14 },
  previewAccent: { width: 44, height: 4, backgroundColor: "#c8ff00", marginBottom: 10 },
  previewHeadline: { color: "#fff", fontSize: 16, fontWeight: "900", letterSpacing: 0.3 },
  previewUrl: { color: "#c8ff00", fontSize: 9, fontWeight: "800", marginTop: 6, letterSpacing: 1 },
  timeline: { height: 5, backgroundColor: "#24343e", borderRadius: 4, marginTop: 13, overflow: "visible", position: "relative" },
  timelineProgress: { height: 5, backgroundColor: "#c8ff00", borderRadius: 4 },
  playhead: { position: "absolute", top: -4, width: 3, height: 13, backgroundColor: "#fff", borderRadius: 2 },
  timelineLabels: { flexDirection: "row", justifyContent: "space-between", marginTop: 7 },
  timelineLabelsText: { color: "#667a86", fontSize: 10 },
  importButton: { flexDirection: "row", alignItems: "center", backgroundColor: "#c8ff00", borderRadius: 16, padding: 14, gap: 12 },
  importIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: "#071016", alignItems: "center", justifyContent: "center" },
  importIconText: { color: "#c8ff00", fontSize: 26, lineHeight: 29 },
  importCopy: { flex: 1 },
  importTitle: { color: "#071016", fontSize: 15, fontWeight: "900" },
  importDescription: { color: "#354400", fontSize: 11, marginTop: 2 },
  chevron: { color: "#071016", fontSize: 27, fontWeight: "300" },
  pressed: { opacity: 0.78 },
  mediaSection: { gap: 8 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  count: { color: "#c8ff00", fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  mediaRail: { gap: 10, paddingVertical: 4 },
  mediaItem: { width: 90 },
  mediaThumb: { width: 90, height: 90, borderRadius: 13, backgroundColor: "#17252e" },
  videoThumb: { alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#ff2027" },
  videoLabel: { color: "#ff2027", fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  videoIndex: { color: "#f8fafc", fontSize: 25, fontWeight: "900", marginTop: 4 },
  removeButton: { position: "absolute", right: -6, top: -6, width: 24, height: 24, borderRadius: 12, backgroundColor: "#ff2027", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#071016" },
  removeText: { color: "#fff", fontSize: 18, lineHeight: 19 },
  mediaName: { color: "#8da0ad", fontSize: 10, marginTop: 6 },
  panel: { backgroundColor: "#101a22", borderRadius: 18, borderWidth: 1, borderColor: "#1c2b35", padding: 14, gap: 12 },
  choiceRow: { flexDirection: "row", gap: 8 },
  choice: { flex: 1, backgroundColor: "#17252e", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 8, borderWidth: 1, borderColor: "#24343e" },
  choiceActive: { backgroundColor: "#24320d", borderColor: "#c8ff00" },
  choiceTitle: { color: "#f8fafc", fontSize: 11, fontWeight: "800" },
  choiceTitleActive: { color: "#c8ff00" },
  choiceDetail: { color: "#667a86", fontSize: 10, marginTop: 3 },
  choiceDetailActive: { color: "#dfff75" },
  durationRow: { flexDirection: "row", gap: 8 },
  durationChoice: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 10, backgroundColor: "#17252e" },
  durationActive: { backgroundColor: "#c8ff00" },
  durationText: { color: "#8da0ad", fontSize: 14, fontWeight: "900" },
  durationTextActive: { color: "#071016" },
  helper: { color: "#667a86", fontSize: 10 },
  templateRow: { flexDirection: "row", alignItems: "center", gap: 11, borderRadius: 12, padding: 10, backgroundColor: "#17252e", borderWidth: 1, borderColor: "#17252e" },
  templateActive: { borderColor: "#c8ff00", backgroundColor: "#1e2d22" },
  templateSwatch: { width: 8, height: 38, borderRadius: 4 },
  swatchLime: { backgroundColor: "#c8ff00" },
  swatchRed: { backgroundColor: "#ff2027" },
  swatchWhite: { backgroundColor: "#f8fafc" },
  templateCopy: { flex: 1 },
  templateTitle: { color: "#f8fafc", fontSize: 13, fontWeight: "800" },
  templateDetail: { color: "#8da0ad", fontSize: 11, marginTop: 2 },
  radio: { color: "#667a86", fontSize: 18 },
  radioActive: { color: "#c8ff00" },
  recipeCard: { flexDirection: "row", alignItems: "center", gap: 11, padding: 13, borderRadius: 16, backgroundColor: "#18252d", borderLeftWidth: 3, borderLeftColor: "#c8ff00" },
  recipeIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: "#24320d", alignItems: "center", justifyContent: "center" },
  recipeSpark: { color: "#c8ff00", fontSize: 18, fontWeight: "900" },
  recipeCopy: { flex: 1 },
  recipeTitle: { color: "#f8fafc", fontWeight: "900", fontSize: 13 },
  recipeText: { color: "#8da0ad", fontSize: 11, marginTop: 3 },
  recipeMeta: { color: "#667a86", fontSize: 9, marginTop: 4 },
  recipeButton: { borderWidth: 1, borderColor: "#c8ff00", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 7 },
  recipeButtonText: { color: "#c8ff00", fontSize: 9, fontWeight: "900", letterSpacing: 0.8 },
  recipeTime: { color: "#c8ff00", fontWeight: "900", fontSize: 13 },
  exportButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, backgroundColor: "#ff2027", borderRadius: 16, paddingVertical: 16, marginTop: 2 },
  exportText: { color: "#fff", fontSize: 15, fontWeight: "900", letterSpacing: 0.4 },
  exportArrow: { color: "#fff", fontSize: 21 },
  footerNote: { color: "#667a86", fontSize: 10, lineHeight: 15, textAlign: "center", paddingHorizontal: 20 },
  bottomBar: { position: "absolute", bottom: 0, left: 0, right: 0, height: 78, backgroundColor: "#0c171e", borderTopWidth: 1, borderTopColor: "#1c2b35", flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingBottom: 8 },
  bottomItem: { alignItems: "center", gap: 4, minWidth: 70 },
  bottomActive: { color: "#c8ff00", fontSize: 10, fontWeight: "800" },
  bottomActiveIcon: { color: "#c8ff00", fontSize: 22, height: 23 },
  bottomText: { color: "#667a86", fontSize: 10, fontWeight: "800" },
  bottomIcon: { color: "#667a86", fontSize: 21, height: 23 },
});
