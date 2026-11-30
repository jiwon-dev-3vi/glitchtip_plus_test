<template>
  <main>
    <h1>vue-3.4.38</h1>
    <button id="trigger-error" @click="fail">Throw Vue error</button>
    <output id="handled-error"></output>
  </main>
</template>

<script>
export default {
  methods: {
    fail() { throw new Error('fixture:vue-3.4.38:vue'); }
  }
};
</script>
