import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:music-2',
      order: 0,
      title: '媒体中心',
    },
    name: 'MediaCenter',
    path: '/media',
    children: [
      {
        name: 'NasMusicPlayer',
        path: '/media/nas-music',
        component: () => import('#/views/media/nas-music/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:hard-drive',
          title: 'NAS 音乐',
        },
      },
    ],
  },
];

export default routes;
