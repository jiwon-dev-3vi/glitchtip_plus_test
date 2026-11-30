<template>
  <main>
    <h1>Vue 오류 수집 테스트</h1>
    <p><code>vue-3.4.38</code></p>
    <p><button type="button" id="trigger-error" @click="fail">Vue 처리 오류 발생</button></p>
    <p><button type="button" id="trigger-browser" @click="failInBrowser">브라우저 오류 발생</button></p>
    <output id="handled-error" role="status"></output>
  </main>
</template>

<script>
export default {
  methods: {
    fail() { throw new Error('fixture:vue-3.4.38:vue'); },
    failInBrowser() {
      window.setTimeout(() => {
        throw new Error('fixture:vue-3.4.38:browser');
      }, 0);
    }
  }
};
</script>
