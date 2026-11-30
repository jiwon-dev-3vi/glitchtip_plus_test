import { createApp } from 'vue';
import App from './App.vue';

const app = createApp(App);
app.config.errorHandler = (error, _instance, info) => {
  console.error(error, info);
  document.getElementById('handled-error').textContent = error.message;
};
app.mount('#app');
