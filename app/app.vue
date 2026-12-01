<script setup>
const result = ref('');

function triggerBrowserError() {
  window.setTimeout(() => {
    throw new Error('fixture:nuxt-4.7.1:browser');
  }, 0);
}

async function triggerServerError() {
  result.value = '요청 중…';
  try {
    const response = await fetch('/api/server-error', { method: 'POST' });
    result.value = `POST /api/server-error → HTTP ${response.status}`;
  } catch {
    result.value = '서버에 요청하지 못했습니다.';
  }
}
</script>

<template>
  <main>
    <h1>Nuxt 오류 수집 테스트</h1>
    <p><code>nuxt-4.7.1</code></p>
    <p><button id="trigger-browser" type="button" @click="triggerBrowserError">브라우저 오류 발생</button></p>
    <p><button id="trigger-server" type="button" @click="triggerServerError">서버 오류 발생</button></p>
    <output id="result" role="status">{{ result }}</output>
  </main>
</template>
