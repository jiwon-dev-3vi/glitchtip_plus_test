export default defineNuxtConfig({
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: 'Nuxt 오류 수집 테스트',
      htmlAttrs: { lang: 'ko' },
    },
  },
});
