import { createApp } from "vue";
import ElementPlus from "element-plus";
import { createPinia } from "pinia";
import "element-plus/dist/index.css";

import "./element.scss";
import App from "./App.vue";
import { internationalization } from "./utils/i18nServices/client";
import { watchSystemAccentColor } from "./utils/systemAccent/systemAccent.renderer";

new internationalization().init();

const app = createApp(App);
const pinia = createPinia();

watchSystemAccentColor(
  (color) => {
    document.documentElement.style.setProperty("--system-accent", color);
  },
  {
    api: window.electronAPI.systemAccent,
  },
);

app.use(ElementPlus);
app.use(pinia);
app.mount("#app");
