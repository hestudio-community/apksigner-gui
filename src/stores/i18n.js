import { defineStore } from "pinia";
import { internationalization } from "@/utils/i18nServices/client.js";

const i18nService = new internationalization();

export const i18nStore = defineStore("i18n", () => {
  return i18nService.geti18nLibrary();
});
