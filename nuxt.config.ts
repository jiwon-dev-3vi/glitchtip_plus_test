export default defineNuxtConfig({
  devtools: { enabled: false },
  nitro: {
    preset: 'node-server',
    replace: { 'process.env.NITRO_PORT': '"80"' },
  },
  app: {
    head: {
      title: 'Nuxt 오류 수집 테스트',
      htmlAttrs: { lang: 'ko' },
    },
  },
});
