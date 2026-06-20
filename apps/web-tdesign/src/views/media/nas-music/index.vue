<script lang="ts" setup>
import { computed, ref } from 'vue';

import {
  ArrowLeft,
  Check,
  ChevronRight,
  Download,
  Grid,
  HardDrive,
  List,
  MoonStar,
  Palette,
  PanelRight,
  Pause,
  Play,
  RotateCw,
  Search,
  Settings,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
  X,
} from '@vben/icons';

import {
  Button,
  Dialog,
  Drawer,
  Input,
  Slider,
  Switch,
  Tag,
  Tooltip,
} from 'tdesign-vue-next';

defineOptions({ name: 'NasMusicPlayer' });

type ThemeMode = 'dark' | 'light';

interface Album {
  artist: string;
  codec: string;
  cover: string;
  plays: string;
  title: string;
}

interface QueueTrack {
  album: string;
  artist: string;
  codec: string;
  cover: string;
  duration: string;
  id: number;
  title: string;
}

const themeMode = ref<ThemeMode>('dark');
const isPlaying = ref(true);
const queueOpen = ref(false);
const settingsOpen = ref(false);
const lyricFocus = ref(false);
const activeWordIndex = ref(2);
const activeTrackId = ref(1);
const progress = ref(45);
const volume = ref(72);
const searchKeyword = ref('');

const navItems = [
  { active: true, count: '42,318', icon: Grid, label: '音乐库' },
  { count: '3,482', icon: Grid, label: '专辑' },
  { count: '1,069', icon: List, label: '艺术家' },
  { count: '126', icon: List, label: '歌单' },
  { count: '31', icon: HardDrive, label: '文件夹' },
  { count: '8', icon: PanelRight, label: '电台 / DLNA' },
];

const recentImports = [
  'JAZZ_ARCHIVE_24BIT',
  'Movies OST',
  '华语 Live Sessions',
];

const albums: Album[] = [
  {
    artist: 'Various Artists',
    codec: 'FLAC 24/96',
    cover: '/nas-music/nas-album-cover-1.png',
    plays: '132 tracks',
    title: 'Neon Tides',
  },
  {
    artist: '林夏 / Live',
    codec: 'ALAC 16/44.1',
    cover: '/nas-music/nas-album-cover-2.png',
    plays: '48 tracks',
    title: '红色月台',
  },
  {
    artist: 'Sora Quartet',
    codec: 'DSD64',
    cover: '/nas-music/nas-album-cover-3.png',
    plays: '22 tracks',
    title: 'Cloud Room',
  },
  {
    artist: 'North Signal',
    codec: 'FLAC 24/192',
    cover: '/nas-music/nas-album-cover-4.png',
    plays: '75 tracks',
    title: '低频星尘',
  },
];

const queueTracks: QueueTrack[] = [
  {
    album: 'Cloud Room',
    artist: 'Midnight Archive',
    codec: 'FLAC 24/96',
    cover: '/nas-music/nas-album-cover-3.png',
    duration: '05:07',
    id: 1,
    title: '夜航星图',
  },
  {
    album: 'Neon Tides',
    artist: 'Various Artists',
    codec: 'FLAC 24/192',
    cover: '/nas-music/nas-album-cover-1.png',
    duration: '04:42',
    id: 2,
    title: 'Glass Harbor',
  },
  {
    album: '红色月台',
    artist: '林夏',
    codec: 'ALAC 16/44.1',
    cover: '/nas-music/nas-album-cover-2.png',
    duration: '03:58',
    id: 3,
    title: '慢速列车',
  },
  {
    album: '低频星尘',
    artist: 'North Signal',
    codec: 'DSD64',
    cover: '/nas-music/nas-album-cover-4.png',
    duration: '06:18',
    id: 4,
    title: 'Sub Orbit',
  },
];

const folders = [
  { color: '#52e28c', count: '18,204 首', name: 'Music/Hi-Res', ratio: 86 },
  { color: '#55d7ff', count: '9,442 首', name: 'Music/Live', ratio: 62 },
  { color: '#ffb13b', count: '14,672 首', name: 'Music/OST', ratio: 74 },
];

const lyricWords = ['我', '想', '和', '你', '一起', '穿过'];
const lyricNextLine = ['晚风', '和', '最后', '一盏灯'];

const playerSettings = ref({
  exclusiveAudio: true,
  gapless: true,
  normalize: false,
  preferLocalLyric: true,
  wordLyric: true,
});

const fallbackTrack = queueTracks[0] as QueueTrack;
const fallbackAlbum = albums[2] as Album;

const currentTrack = computed<QueueTrack>(
  () =>
    queueTracks.find((track) => track.id === activeTrackId.value) ??
    fallbackTrack,
);

const currentAlbum = computed<Album>(
  () =>
    albums.find((album) => album.title === currentTrack.value.album) ??
    fallbackAlbum,
);

const activeLyricText = computed(() => lyricWords[activeWordIndex.value] ?? '');

function setTheme(mode: ThemeMode) {
  themeMode.value = mode;
}

function togglePlay() {
  isPlaying.value = !isPlaying.value;
}

function selectTrack(track: QueueTrack) {
  activeTrackId.value = track.id;
  isPlaying.value = true;
  progress.value = track.id === 1 ? 45 : 12 + track.id * 8;
  activeWordIndex.value = track.id === 1 ? 2 : 0;
}

function nextWord() {
  activeWordIndex.value = (activeWordIndex.value + 1) % lyricWords.length;
}

function previousWord() {
  activeWordIndex.value =
    activeWordIndex.value === 0
      ? lyricWords.length - 1
      : activeWordIndex.value - 1;
}

function resetWord() {
  activeWordIndex.value = 0;
}

function openQueue() {
  queueOpen.value = true;
}

function openSettings() {
  settingsOpen.value = true;
}
</script>

<template>
  <div
    class="nas-music-page"
    :class="{
      'is-light': themeMode === 'light',
      'is-lyrics-focus': lyricFocus,
    }"
  >
    <aside class="nas-sidebar">
      <div class="brand-block">
        <div class="brand-mark">
          <HardDrive class="size-5" />
        </div>
        <div>
          <div class="brand-title">Aurora NAS</div>
          <div class="brand-subtitle">Music Station</div>
        </div>
      </div>

      <div class="server-card">
        <div class="server-status">
          <span class="status-dot"></span>
          DS923+ / music
        </div>
        <div class="server-copy">扫描中 42,318 tracks</div>
      </div>

      <nav class="nav-list">
        <button
          v-for="item in navItems"
          :key="item.label"
          class="nav-item"
          :class="{ active: item.active }"
          type="button"
        >
          <component :is="item.icon" class="size-4" />
          <span>{{ item.label }}</span>
          <small>{{ item.count }}</small>
        </button>
      </nav>

      <section class="imports-block">
        <div class="section-kicker">最近导入</div>
        <button
          v-for="item in recentImports"
          :key="item"
          class="import-pill"
          type="button"
        >
          <Download class="size-3.5" />
          <span>{{ item }}</span>
        </button>
      </section>
    </aside>

    <main class="nas-main">
      <header class="topbar">
        <div>
          <div class="section-kicker">NAS 智能音乐库</div>
          <h1>音乐库</h1>
          <p>42,318 首歌 · 3.2TB NAS Library · 最近扫描 2 分钟前</p>
        </div>
        <div class="top-actions">
          <div class="theme-toggle" aria-label="主题切换">
            <Button
              :theme="themeMode === 'dark' ? 'primary' : 'default'"
              size="small"
              variant="outline"
              @click="setTheme('dark')"
            >
              <template #icon><MoonStar class="size-4" /></template>
              深色
            </Button>
            <Button
              :theme="themeMode === 'light' ? 'primary' : 'default'"
              size="small"
              variant="outline"
              @click="setTheme('light')"
            >
              <template #icon><Sun class="size-4" /></template>
              浅色
            </Button>
          </div>
          <Tooltip content="播放队列">
            <Button shape="circle" variant="outline" @click="openQueue">
              <List class="size-4" />
            </Button>
          </Tooltip>
          <Tooltip content="播放器设置">
            <Button shape="circle" variant="outline" @click="openSettings">
              <Settings class="size-4" />
            </Button>
          </Tooltip>
        </div>
      </header>

      <section v-if="!lyricFocus" class="library-layout">
        <div class="library-column">
          <div class="search-row">
            <Input
              v-model="searchKeyword"
              clearable
              placeholder="搜索专辑、歌手、文件夹或歌词"
            >
              <template #prefix-icon>
                <Search class="size-4" />
              </template>
            </Input>
            <Tag class="sync-tag" theme="success" variant="light">
              DS923+ 在线 · 2.4TB
            </Tag>
          </div>

          <section class="hero-panel">
            <div class="hero-copy">
              <div class="section-kicker">NAS 智能推荐</div>
              <h2>晚间无损精选</h2>
              <p>
                根据最近播放、文件夹标签和 ReplayGain 自动整理。适合书房 DAC
                连续播放。
              </p>
              <div class="hero-tags">
                <Tag>192kHz</Tag>
                <Tag>本地缓存</Tag>
                <Tag>歌词完整</Tag>
              </div>
              <Button theme="primary" @click="isPlaying = true">
                <template #icon><Play class="size-4" /></template>
                播放精选
              </Button>
            </div>
            <button
              class="hero-cover-button"
              type="button"
              @click="lyricFocus = true"
            >
              <img :src="currentAlbum.cover" alt="当前专辑封面" />
            </button>
          </section>

          <section class="section-block">
            <div class="section-header">
              <div>
                <div class="section-kicker">Recently added</div>
                <h3>最近添加</h3>
              </div>
              <div class="filter-buttons">
                <Button size="small" variant="outline">按文件夹</Button>
                <Button size="small" variant="outline">按年份</Button>
              </div>
            </div>
            <div class="album-grid">
              <article
                v-for="album in albums"
                :key="album.title"
                class="album-card"
              >
                <img :src="album.cover" :alt="album.title" />
                <div>
                  <h4>{{ album.title }}</h4>
                  <p>{{ album.artist }}</p>
                  <div class="album-meta">
                    <span>{{ album.codec }}</span>
                    <span>{{ album.plays }}</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section class="folder-panel">
            <div class="section-header">
              <div>
                <div class="section-kicker">NAS folders</div>
                <h3>NAS 文件夹健康度</h3>
              </div>
              <RotateCw class="size-4 subtle-icon" />
            </div>
            <div class="folder-list">
              <div
                v-for="folder in folders"
                :key="folder.name"
                class="folder-row"
              >
                <div>
                  <strong>{{ folder.name }}</strong>
                  <span>{{ folder.count }}</span>
                </div>
                <div class="folder-meter">
                  <span
                    :style="{
                      background: folder.color,
                      width: `${folder.ratio}%`,
                    }"
                  ></span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside class="now-playing-panel">
          <div class="panel-header">
            <div>
              <div class="section-kicker">正在播放</div>
              <h3>{{ currentTrack.title }}</h3>
              <p>{{ currentTrack.artist }} · {{ currentTrack.album }}</p>
            </div>
            <Tag theme="primary" variant="light">{{ currentTrack.codec }}</Tag>
          </div>

          <button
            class="large-cover-button"
            type="button"
            @click="lyricFocus = true"
          >
            <img :src="currentTrack.cover" alt="正在播放封面" />
          </button>

          <div class="lyric-preview">
            <div class="section-kicker">逐字歌词</div>
            <p class="lyric-muted">穿过城市的低频与风</p>
            <p class="lyric-current">
              <button
                v-for="(word, index) in lyricWords"
                :key="word"
                class="word-button"
                :class="{ active: index === activeWordIndex }"
                type="button"
                @click="activeWordIndex = index"
              >
                {{ word }}
              </button>
            </p>
            <p class="lyric-muted">晚风和最后一盏灯</p>
          </div>

          <div class="waveform" aria-hidden="true">
            <span
              v-for="index in 28"
              :key="index"
              :class="{ active: index <= Math.round(progress / 4) }"
              :style="{ height: `${16 + ((index * 11) % 30)}px` }"
            ></span>
          </div>

          <Button block theme="primary" @click="lyricFocus = true">
            打开逐字歌词
            <template #suffix><ChevronRight class="size-4" /></template>
          </Button>
        </aside>
      </section>

      <section v-else class="lyrics-stage">
        <div class="lyrics-topline">
          <Button shape="circle" variant="outline" @click="lyricFocus = false">
            <ArrowLeft class="size-4" />
          </Button>
          <div>
            <div class="section-kicker">逐字歌词 Focus</div>
            <h2>{{ currentTrack.title }}</h2>
          </div>
          <Button shape="circle" variant="outline" @click="openQueue">
            <List class="size-4" />
          </Button>
        </div>

        <div class="lyrics-focus-grid">
          <img :src="currentTrack.cover" alt="歌词模式封面" />
          <div class="lyrics-lines">
            <p class="past-line">穿过城市的低频与风</p>
            <div class="current-line">
              <button
                v-for="(word, index) in lyricWords"
                :key="word"
                class="focus-word"
                :class="{ active: index === activeWordIndex }"
                type="button"
                @click="activeWordIndex = index"
              >
                {{ word }}
              </button>
            </div>
            <div class="next-line">
              <span v-for="word in lyricNextLine" :key="word">{{ word }}</span>
            </div>
          </div>
        </div>

        <div class="lyrics-actions">
          <Button variant="outline" @click="previousWord">上一字</Button>
          <Button theme="primary" @click="nextWord">
            下一字高亮 · {{ activeLyricText }}
          </Button>
          <Button variant="outline" @click="resetWord">回到首字</Button>
        </div>
      </section>
    </main>

    <footer class="bottom-player">
      <div class="mini-track">
        <img :src="currentTrack.cover" alt="底部播放封面" />
        <div>
          <strong>{{ currentTrack.title }}</strong>
          <span>{{ currentTrack.artist }}</span>
        </div>
      </div>

      <div class="transport">
        <Tooltip content="上一首">
          <Button shape="circle" variant="text">
            <SkipBack class="size-4" />
          </Button>
        </Tooltip>
        <Button
          class="play-button"
          shape="circle"
          theme="primary"
          @click="togglePlay"
        >
          <Pause v-if="isPlaying" class="size-5" />
          <Play v-else class="size-5" />
        </Button>
        <Tooltip content="下一首">
          <Button shape="circle" variant="text">
            <SkipForward class="size-4" />
          </Button>
        </Tooltip>
      </div>

      <div class="progress-zone">
        <span>02:18</span>
        <Slider v-model="progress" :max="100" :min="0" />
        <span>{{ currentTrack.duration }}</span>
      </div>

      <div class="volume-zone">
        <Volume2 class="size-4" />
        <Slider v-model="volume" :max="100" :min="0" />
      </div>
    </footer>

    <Drawer
      v-model:visible="queueOpen"
      destroy-on-close
      header="播放队列"
      placement="right"
      size="420px"
    >
      <div class="queue-drawer">
        <div class="queue-summary">
          <span>接下来播放</span>
          <strong>{{ queueTracks.length }} 首 · Living Room DAC</strong>
        </div>
        <button
          v-for="track in queueTracks"
          :key="track.id"
          class="queue-track"
          :class="{ active: track.id === activeTrackId }"
          type="button"
          @click="selectTrack(track)"
        >
          <img :src="track.cover" :alt="track.title" />
          <span>
            <strong>{{ track.title }}</strong>
            <small>{{ track.artist }} · {{ track.album }}</small>
          </span>
          <em>{{ track.duration }}</em>
        </button>
      </div>
    </Drawer>

    <Dialog
      v-model:visible="settingsOpen"
      attach="body"
      destroy-on-close
      header="播放器设置"
      width="560px"
      :footer="false"
    >
      <div class="settings-dialog">
        <div class="settings-intro">
          <Palette class="size-5" />
          <div>
            <strong>NAS、歌词和播放行为</strong>
            <span>SMB: //DS923/music · 当前扫描 Music/Hi-Res/2026</span>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <strong>歌词来源</strong>
            <span>优先读取同目录 .lrc / .ttml，缺失时使用内嵌歌词</span>
          </div>
          <Switch v-model="playerSettings.preferLocalLyric" />
        </div>
        <div class="setting-row">
          <div>
            <strong>逐字歌词</strong>
            <span>启用 word timestamp；低于 120ms 的词自动合并</span>
          </div>
          <Switch v-model="playerSettings.wordLyric" />
        </div>
        <div class="setting-row">
          <div>
            <strong>无缝播放</strong>
            <span>跨专辑队列自动预载下一首音频缓冲</span>
          </div>
          <Switch v-model="playerSettings.gapless" />
        </div>
        <div class="setting-row">
          <div>
            <strong>Web Audio Exclusive</strong>
            <span>输出到 Living Room DAC，保持原始采样率</span>
          </div>
          <Switch v-model="playerSettings.exclusiveAudio" />
        </div>
        <div class="setting-row">
          <div>
            <strong>响度标准化</strong>
            <span>使用 ReplayGain album mode，保留动态范围</span>
          </div>
          <Switch v-model="playerSettings.normalize" />
        </div>

        <div class="dialog-actions">
          <Button variant="outline" @click="settingsOpen = false">
            <template #icon><X class="size-4" /></template>
            取消
          </Button>
          <Button theme="primary" @click="settingsOpen = false">
            <template #icon><Check class="size-4" /></template>
            完成
          </Button>
        </div>
      </div>
    </Dialog>
  </div>
</template>

<style scoped>
.nas-music-page {
  --nas-accent: #ffb13b;
  --nas-accent-strong: #ff8f2f;
  --nas-bg: #080b13;
  --nas-border: rgb(255 255 255 / 10%);
  --nas-card: rgb(18 22 34 / 78%);
  --nas-card-strong: rgb(25 30 45 / 92%);
  --nas-cyan: #55d7ff;
  --nas-green: #52e28c;
  --nas-muted: #8f9bb4;
  --nas-panel: rgb(12 15 24 / 82%);
  --nas-pink: #ff4d7e;
  --nas-soft: rgb(255 255 255 / 7%);
  --nas-text: #f6f8ff;
  --nas-text-weak: #c6cfe2;

  position: relative;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 18px;
  min-height: calc(100vh - 88px);
  padding: 18px;
  overflow: hidden;
  color: var(--nas-text);
  background:
    linear-gradient(135deg, rgb(255 177 59 / 14%), transparent 36%),
    linear-gradient(215deg, rgb(85 215 255 / 12%), transparent 34%),
    var(--nas-bg);
}

.nas-music-page.is-light {
  --nas-accent: #f2a000;
  --nas-accent-strong: #c97700;
  --nas-bg: #f4f7fb;
  --nas-border: rgb(23 32 51 / 12%);
  --nas-card: rgb(255 255 255 / 86%);
  --nas-card-strong: #fff;
  --nas-cyan: #0086ad;
  --nas-green: #2aae63;
  --nas-muted: #7b8699;
  --nas-panel: rgb(255 255 255 / 92%);
  --nas-pink: #d83a68;
  --nas-soft: rgb(23 32 51 / 6%);
  --nas-text: #172033;
  --nas-text-weak: #586276;
}

.nas-sidebar,
.nas-main,
.bottom-player,
.now-playing-panel,
.hero-panel,
.folder-panel,
.lyrics-stage {
  background: var(--nas-panel);
  border: 1px solid var(--nas-border);
  border-radius: 8px;
  box-shadow: 0 24px 60px rgb(0 0 0 / 26%);
  backdrop-filter: blur(22px);
}

.is-light .nas-sidebar,
.is-light .nas-main,
.is-light .bottom-player,
.is-light .now-playing-panel,
.is-light .hero-panel,
.is-light .folder-panel,
.is-light .lyrics-stage {
  box-shadow: 0 18px 50px rgb(80 96 120 / 14%);
}

.nas-sidebar {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
  padding: 20px;
}

.brand-block,
.server-status,
.top-actions,
.section-header,
.panel-header,
.lyrics-topline,
.mini-track,
.transport,
.progress-zone,
.volume-zone,
.dialog-actions {
  display: flex;
  align-items: center;
}

.brand-block {
  gap: 12px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  color: #17110a;
  background: linear-gradient(145deg, var(--nas-accent), var(--nas-pink));
  border: 1px solid rgb(255 177 59 / 42%);
  border-radius: 8px;
}

.brand-title,
.mini-track strong,
.queue-track strong,
.setting-row strong,
.settings-intro strong {
  display: block;
  font-weight: 650;
  color: var(--nas-text);
}

.brand-subtitle,
.server-copy,
.section-kicker,
.topbar p,
.panel-header p,
.lyric-muted,
.mini-track span,
.setting-row span,
.settings-intro span,
.queue-track small,
.folder-row span {
  color: var(--nas-muted);
}

.server-card,
.import-pill,
.nav-item,
.album-card,
.queue-track,
.setting-row,
.settings-intro {
  background: var(--nas-soft);
  border: 1px solid var(--nas-border);
  border-radius: 8px;
}

.server-card {
  padding: 14px;
}

.server-status {
  gap: 8px;
  font-size: 13px;
  font-weight: 620;
}

.status-dot {
  width: 9px;
  height: 9px;
  background: var(--nas-green);
  border-radius: 999px;
  box-shadow: 0 0 18px var(--nas-green);
}

.server-copy {
  margin-top: 6px;
  font-size: 12px;
}

.nav-list,
.imports-block,
.folder-list,
.queue-drawer,
.settings-dialog {
  display: flex;
  flex-direction: column;
}

.nav-list {
  gap: 8px;
}

.nav-item,
.import-pill,
.queue-track {
  width: 100%;
  color: var(--nas-text-weak);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.nav-item {
  display: grid;
  grid-template-columns: 20px 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  text-align: left;
}

.nav-item:hover,
.import-pill:hover,
.queue-track:hover,
.album-card:hover {
  border-color: rgb(255 177 59 / 46%);
  transform: translateY(-1px);
}

.nav-item.active {
  color: var(--nas-text);
  background: rgb(255 177 59 / 16%);
}

.nav-item small {
  font-size: 11px;
  color: var(--nas-muted);
}

.imports-block {
  gap: 8px;
  margin-top: auto;
}

.section-kicker {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0;
}

.import-pill {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 9px 10px;
  font-size: 12px;
}

.nas-main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 20px;
  padding-bottom: 110px;
}

.topbar {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  justify-content: space-between;
}

.topbar h1,
.hero-panel h2,
.section-header h3,
.panel-header h3,
.lyrics-topline h2 {
  margin: 4px 0 0;
  color: var(--nas-text);
  letter-spacing: 0;
}

.topbar h1 {
  font-size: 30px;
  line-height: 38px;
}

.topbar p,
.hero-panel p {
  margin: 6px 0 0;
}

.top-actions {
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
}

.theme-toggle {
  display: flex;
  gap: 6px;
  padding: 4px;
  background: var(--nas-soft);
  border: 1px solid var(--nas-border);
  border-radius: 8px;
}

.library-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 352px;
  gap: 16px;
  min-height: 0;
}

.library-column {
  min-width: 0;
}

.search-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}

.sync-tag {
  min-width: max-content;
}

.hero-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 22px;
  align-items: center;
  padding: 22px;
  background:
    linear-gradient(135deg, rgb(255 177 59 / 18%), transparent 58%),
    var(--nas-card);
}

.is-light .hero-panel {
  background:
    linear-gradient(135deg, rgb(255 240 207 / 88%), transparent 62%),
    var(--nas-card);
}

.hero-panel h2 {
  font-size: 34px;
  line-height: 42px;
}

.hero-panel p {
  max-width: 560px;
  color: var(--nas-text-weak);
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0;
}

.hero-cover-button,
.large-cover-button {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 8px;
}

.hero-cover-button img,
.large-cover-button img,
.album-card img,
.mini-track img,
.queue-track img,
.lyrics-focus-grid img {
  display: block;
  width: 100%;
  object-fit: cover;
}

.hero-cover-button img {
  aspect-ratio: 1;
  box-shadow: 0 26px 44px rgb(0 0 0 / 32%);
}

.section-block {
  margin-top: 16px;
}

.section-header,
.panel-header,
.lyrics-topline {
  gap: 14px;
  justify-content: space-between;
  margin-bottom: 14px;
}

.filter-buttons {
  display: flex;
  gap: 8px;
}

.album-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.album-card {
  min-width: 0;
  padding: 10px;
}

.album-card img {
  aspect-ratio: 1;
  border-radius: 6px;
}

.album-card h4,
.album-card p {
  margin: 10px 0 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.album-card h4 {
  font-size: 14px;
  color: var(--nas-text);
}

.album-card p,
.album-meta {
  font-size: 12px;
  color: var(--nas-muted);
}

.album-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: space-between;
  margin-top: 8px;
}

.folder-panel {
  padding: 16px;
  margin-top: 16px;
  background: var(--nas-card);
}

.subtle-icon {
  color: var(--nas-muted);
}

.folder-list {
  gap: 12px;
}

.folder-row {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 14px;
  align-items: center;
}

.folder-row strong {
  display: block;
  font-size: 13px;
  color: var(--nas-text);
}

.folder-row span {
  font-size: 12px;
}

.folder-meter {
  height: 8px;
  overflow: hidden;
  background: var(--nas-soft);
  border-radius: 999px;
}

.folder-meter span {
  display: block;
  height: 100%;
  border-radius: inherit;
}

.now-playing-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 16px;
  background: var(--nas-card);
}

.large-cover-button img {
  aspect-ratio: 1;
  border-radius: 8px;
  box-shadow: 0 24px 42px rgb(0 0 0 / 30%);
}

.lyric-preview {
  padding: 14px;
  background: var(--nas-soft);
  border: 1px solid var(--nas-border);
  border-radius: 8px;
}

.lyric-preview p {
  margin: 8px 0 0;
}

.lyric-current {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.word-button,
.focus-word {
  color: var(--nas-text);
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 6px;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.word-button {
  padding: 2px 5px;
  font-size: 20px;
  font-weight: 700;
}

.word-button.active,
.focus-word.active {
  color: #20140a;
  background: var(--nas-accent);
}

.waveform {
  display: flex;
  gap: 4px;
  align-items: center;
  height: 46px;
}

.waveform span {
  width: 4px;
  background: var(--nas-soft);
  border-radius: 999px;
}

.waveform span.active {
  background: linear-gradient(180deg, var(--nas-cyan), var(--nas-accent));
}

.lyrics-stage {
  min-height: 590px;
  padding: 22px;
  background:
    linear-gradient(135deg, rgb(255 77 126 / 13%), transparent 48%),
    var(--nas-card);
}

.lyrics-focus-grid {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 34px;
  align-items: center;
  min-height: 420px;
}

.lyrics-focus-grid img {
  aspect-ratio: 1;
  border-radius: 8px;
  box-shadow: 0 28px 52px rgb(0 0 0 / 34%);
}

.lyrics-lines {
  min-width: 0;
}

.past-line,
.next-line {
  font-size: 22px;
  color: var(--nas-muted);
}

.current-line {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 26px 0;
}

.focus-word {
  padding: 8px 10px;
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 750;
  line-height: 1.1;
}

.next-line {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.lyrics-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.bottom-player {
  position: absolute;
  right: 18px;
  bottom: 18px;
  left: 296px;
  display: grid;
  grid-template-columns: 230px 150px minmax(220px, 1fr) 180px;
  gap: 16px;
  align-items: center;
  padding: 12px 14px;
  background: var(--nas-card-strong);
}

.mini-track {
  gap: 10px;
  min-width: 0;
}

.mini-track img {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  border-radius: 6px;
}

.mini-track div {
  min-width: 0;
}

.mini-track strong,
.mini-track span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.transport {
  gap: 8px;
  justify-content: center;
}

.play-button {
  width: 46px;
  height: 46px;
}

.progress-zone,
.volume-zone {
  gap: 10px;
  min-width: 0;
}

.progress-zone span {
  flex: 0 0 auto;
  width: 42px;
  font-size: 12px;
  color: var(--nas-muted);
  text-align: center;
}

.volume-zone {
  color: var(--nas-muted);
}

.queue-drawer {
  gap: 12px;
}

.queue-summary {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px;
  background: rgb(255 177 59 / 12%);
  border-radius: 8px;
}

.queue-summary span {
  color: var(--nas-muted);
}

.queue-track {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 10px;
  text-align: left;
}

.queue-track.active {
  background: rgb(255 177 59 / 14%);
  border-color: rgb(255 177 59 / 58%);
}

.queue-track img {
  width: 52px;
  height: 52px;
  border-radius: 6px;
}

.queue-track span {
  min-width: 0;
}

.queue-track strong,
.queue-track small {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.queue-track em {
  font-size: 12px;
  font-style: normal;
  color: var(--nas-muted);
}

.settings-dialog {
  gap: 12px;
}

.settings-intro,
.setting-row {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px;
}

.settings-intro {
  justify-content: flex-start;
  background: rgb(85 215 255 / 10%);
}

.setting-row div,
.settings-intro div {
  min-width: 0;
}

.setting-row span,
.settings-intro span {
  display: block;
  margin-top: 3px;
  font-size: 12px;
}

.dialog-actions {
  gap: 10px;
  justify-content: flex-end;
  padding-top: 4px;
}

:deep(.t-button) {
  border-radius: 8px;
}

:deep(.t-button--shape-circle) {
  border-radius: 999px;
}

:deep(.t-input),
:deep(.t-slider__rail),
:deep(.t-tag) {
  border-radius: 8px;
}

:deep(.t-drawer),
:deep(.t-dialog) {
  color: var(--nas-text);
}

:deep(.t-drawer__body),
:deep(.t-dialog__body) {
  background: var(--nas-bg);
}

@media (max-width: 1320px) {
  .nas-music-page {
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .library-layout {
    grid-template-columns: 1fr;
  }

  .now-playing-panel {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .bottom-player {
    left: 256px;
    grid-template-columns: 210px 140px minmax(200px, 1fr);
  }

  .volume-zone {
    display: none;
  }
}

@media (max-width: 980px) {
  .nas-music-page {
    display: block;
    min-height: auto;
    padding-bottom: 120px;
  }

  .nas-sidebar {
    margin-bottom: 16px;
  }

  .nav-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .topbar,
  .search-row,
  .hero-panel,
  .now-playing-panel,
  .lyrics-focus-grid,
  .bottom-player {
    grid-template-columns: 1fr;
  }

  .topbar {
    display: grid;
  }

  .album-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bottom-player {
    position: fixed;
    left: 18px;
  }
}

@media (max-width: 640px) {
  .nas-music-page {
    padding: 10px;
    padding-bottom: 122px;
  }

  .nas-sidebar,
  .nas-main {
    padding: 14px;
  }

  .nav-list,
  .album-grid {
    grid-template-columns: 1fr;
  }

  .folder-row,
  .queue-track {
    grid-template-columns: 1fr;
  }

  .queue-track img {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
  }

  .focus-word {
    font-size: 36px;
  }

  .bottom-player {
    right: 10px;
    bottom: 10px;
    left: 10px;
  }
}
</style>
