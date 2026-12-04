import { createApp } from "vue";
import ElementPlus from "element-plus";
import { createPinia } from "pinia";
import "element-plus/dist/index.css";

import "./element.scss";
import App from "./App.vue";
import { internationalization } from "./utils/i18nServices/client";

new internationalization().init();

const app = createApp(App);
const pinia = createPinia();

app.use(ElementPlus);
app.use(pinia);
app.mount("#app");
