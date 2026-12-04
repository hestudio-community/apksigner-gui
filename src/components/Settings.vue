<template>
  <div class="pages" :class="{ back: !openAdvancedSettings }">
    <Transition name="slide">
      <div v-if="!openAdvancedSettings" class="mainPage">
        <h2 style="display: flex; justify-content: space-between">
          <text>{{ i18n.Setting }}</text>
          <div style="display: flex; flex-direction: row; margin-right: 2px">
            <el-button
              text
              style="height: 32px; width: 32px"
              @click="open_devtools"
              v-if="isDevMode"
              ><span class="material-symbols-rounded" style="font-size: 20px">
                code
              </span></el-button
            >
            <el-button
              text
              style="height: 32px; width: 32px"
              @click="open_about"
            >
              <span class="material-symbols-rounded" style="font-size: 20px">
                info
              </span></el-button
            >
          </div>
        </h2>
        <el-scrollbar style="max-height: calc(100vh - 120px)">
          <el-card style="display: flex; flex-direction: column">
            <div>
              <text>{{ i18n.apksignerLocation }}</text>
              <el-input v-model="apksigner" placeholder="apksigner">
                <template #append>
                  <el-button @click="open_apksigner">
                    <el-icon> <FolderOpened /> </el-icon
                  ></el-button>
                </template>
              </el-input>
            </div>
            <br />
            <div>
              <text>{{ i18n.zipalignLocation }}</text>
              <el-input v-model="zipalign" placeholder="zipalign">
                <template #append>
                  <el-button @click="open_zipalign">
                    <el-icon> <FolderOpened /> </el-icon
                  ></el-button>
                </template>
              </el-input>
            </div>
            <br />
            <div style="justify-self: end">
              <el-button text bg type="primary" @click="save_filepath">
                {{ i18n.save }}
              </el-button>
            </div>
          </el-card>
          <el-card>
            <div style="justify-self: end">
              <el-button text bg type="primary" @click="open_advancedSetting">{{
                i18n.advancedSettings
              }}</el-button>
            </div>
          </el-card>
        </el-scrollbar>
      </div>
      <div v-else class="advancedSetting">
        <el-page-header @back="close_advancedSetting" :title="i18n.back">
          <template #icon>
            <el-icon size="24"><Back /></el-icon>
          </template>
          <template #content>
            <h3>{{ i18n.advancedSettings }}</h3>
          </template>
        </el-page-header>
        <el-scrollbar
          style="max-height: calc(100vh - 120px); height: calc(100vh - 120px)"
        >
          <el-card>
            <div
              style="
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div>
                <text>{{ i18n.signAdvancedOptions }}</text>
              </div>
              <div>
                <el-switch
                  v-model="advancedSetting"
                  @change="openSignAdvancedSetting"
                />
              </div>
            </div>
          </el-card>
          <el-card>
            <div>
              <text>{{ i18n.chooseLanguage }}</text>
            </div>
            <br />
            <el-select v-model="lang.chooseLang" @change="changelanguage">
              <el-option
                v-for="item in lang.langlist"
                :key="item.lang"
                :label="item.display"
                :value="item.lang"
              />
            </el-select>
          </el-card>
          <el-card>
            <div>
              <text>{{ i18n.chooseFont }}</text>
            </div>
            <br />
            <el-select
              v-model="font.selected"
              filterable
              :loading="font.loading"
              @visible-change="handleFontDropdown"
              @change="changeFont"
            >
              <el-option
                :label="i18n.systemFontDefault"
                :value="font.systemDefaultValue"
              />
              <el-option
                v-for="item in font.list"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-card>
          <el-card>
            <div
              style="
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div>
                <text>{{ i18n.cacheCleanup }}</text>
              </div>
              <div>
                <el-button
                  text
                  bg
                  type="primary"
                  :loading="cleaningTmpDir"
                  @click="clearTmpDir"
                  >{{ i18n.clean }}</el-button
                >
              </div>
            </div>
            <div v-if="!CheckAppStore">
              <br />
              <div
                style="
                  display: flex;
                  flex-direction: row;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <div>
                  <text>{{ i18n.openAutoCheckUpdate }}</text>
                </div>
                <div>
                  <el-switch
                    v-model="AutoCheckUpdate"
                    @change="ChangeAutoCheckUpdate"
                  />
                </div>
              </div>
            </div>
          </el-card>
          <el-card>
            <div
              style="
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div>
                <text>{{ i18n.backupConfig }}</text>
              </div>
              <div>
                <el-button text bg type="primary" @click="backupConfig">{{
                  i18n.backup
                }}</el-button>
              </div>
            </div>
            <br />
            <div
              style="
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div>
                <text>{{ i18n.restoreConfig }}</text>
              </div>
              <div>
                <el-button text bg type="primary" @click="restoreConfig">{{
                  i18n.restore
                }}</el-button>
              </div>
            </div>
          </el-card>
        </el-scrollbar>
      </div>
    </Transition>
  </div>
</template>

<style>
.el-input {
  margin-top: 5px;
}

.el-page-header__title {
  font-size: 18px;
  color: gray;
}

/* 卡片样式 */
.el-card {
  border-radius: 8px;
}

.font-preview-wrapper {
  margin-top: 12px;
}

.font-preview-text {
  font-family: var(--app-font-preview, var(--app-font-stack));
}

/* 主页面和高级设置页面样式 */
.mainPage,
.advancedSetting {
  height: 100%;
  overflow: hidden;
}

.pages {
  position: relative;
  overflow: hidden;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

/* enter page */
.slide-enter-from {
  transform: translateX(100%);
}

.slide-leave-to {
  transform: translateX(-100%);
}

/* back page */
.back .slide-enter-from {
  transform: translateX(-100%);
}
.back .slide-leave-to {
  transform: translateX(100%);
}

.slide-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
}
</style>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { FolderOpened, Back } from "@element-plus/icons-vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { internationalization } from "../utils/i18nServices/client.js";
import { supportLangList } from "../utils/i18nServices/config.js";

const emit = defineEmits(["advancedSetting"]);

const apksigner = ref("");
const zipalign = ref("");
const advancedSetting = ref(false);
const cleaningTmpDir = ref(false);
const openAdvancedSettings = ref(false);
const lang = reactive({
  chooseLang: "",
  langlist: [],
});
const font = reactive({
  list: [],
  selected: "__SYSTEM_DEFAULT__",
  loading: false,
  loaded: false,
  systemDefaultValue: "__SYSTEM_DEFAULT__",
});
const defaultFontStack = ref(
  'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Microsoft JhengHei", "Noto Sans CJK SC", "Noto Sans CJK TC", Tahoma, Geneva, Verdana, sans-serif',
);
const i18n = reactive({
  Setting: undefined,
  apksignerLocation: undefined,
  zipalignLocation: undefined,
  save: undefined,
  saveSuccess: undefined,
  advancedSettings: undefined,
  signAdvancedOptions: undefined,
  cacheCleanup: undefined,
  clean: undefined,
  CheckDeficiencies: undefined,
  advancedOptions: undefined,
  openAdvancedOptions: undefined,
  confirm: undefined,
  cancel: undefined,
  cacheCleanSuccess: undefined,
  cacheCleanFailed: undefined,
  advancedSettingWarning: undefined,
  chooseLanguage: undefined,
  chooseFont: undefined,
  systemFontDefault: undefined,
  isChangeLanguageTo: undefined,
  back: undefined,
  openAutoCheckUpdate: undefined,
  fileNotExists: undefined,
  backupConfig: undefined,
  restoreConfig: undefined,
  backup: undefined,
  restore: undefined,
  backupSuccess: undefined,
  restoreSuccess: undefined,
  restoreError: undefined,
  backupError: undefined,
});
const AutoCheckUpdate = ref(false);
const CheckAppStore = ref(false);
const isDevMode = ref(false);

function cleanupFontName(name) {
  if (!name || typeof name !== "string") {
    return "";
  }
  const withoutExtension = name
    .replace(/\.(ttf|otf|ttc|otc|dfont|woff2?|pcf)$/i, "")
    .replace(/\s*\(.*?\)\s*/g, " ")
    .trim();
  if (!withoutExtension) {
    return "";
  }
  return withoutExtension.replace(/\s+/g, " ").trim();
}

function formatFontLabel(name) {
  const cleaned = cleanupFontName(name);
  if (!cleaned) {
    return typeof name === "string" ? name.trim() : "";
  }
  const replaced = cleaned
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
  if (!replaced) {
    return cleaned;
  }
  return replaced
    .split(" ")
    .map((word) => {
      if (/^[A-Za-z]+$/.test(word)) {
        if (/^[A-Z]+$/.test(word)) {
          return word;
        }
        return word[0].toUpperCase() + word.slice(1).toLowerCase();
      }
      return word;
    })
    .join(" ");
}

function normalizeFontKey(name) {
  const cleaned = cleanupFontName(name);
  if (!cleaned) {
    return "";
  }
  return cleaned.toLowerCase().replace(/[\s_-]+/g, "");
}

function handleFontDropdown(visible) {
  if (visible && !font.loaded) {
    loadFonts();
  }
}

async function loadFonts() {
  if (font.loading || font.loaded) {
    return;
  }
  font.loading = true;
  try {
    const fonts = await window.electronAPI.getSystemFonts();
    if (Array.isArray(fonts)) {
      const dedupe = new Map();
      for (const entry of fonts) {
        if (entry && typeof entry === "object" && entry.value) {
          const value =
            typeof entry.value === "string" ? entry.value.trim() : "";
          if (!value) {
            continue;
          }
          const labelCandidate =
            entry.label && typeof entry.label === "string"
              ? entry.label.trim()
              : "";
          const label = labelCandidate || formatFontLabel(value) || value;
          const key = normalizeFontKey(value);
          if (!key) {
            continue;
          }
          const existing = dedupe.get(key);
          if (existing) {
            if (
              existing.label === existing.value &&
              label &&
              label !== existing.label
            ) {
              dedupe.set(key, { value, label });
            }
            continue;
          }
          dedupe.set(key, { value, label });
        } else if (typeof entry === "string") {
          const value = entry.trim();
          if (!value) {
            continue;
          }
          const key = normalizeFontKey(value);
          if (!key) {
            continue;
          }
          const label = formatFontLabel(value) || value;
          const existing = dedupe.get(key);
          if (existing) {
            if (
              existing.label === existing.value &&
              label !== existing.label
            ) {
              dedupe.set(key, { value, label });
            }
            continue;
          }
          dedupe.set(key, { value, label });
        }
      }
      const items = Array.from(dedupe.values());
      items.sort((a, b) =>
        a.label.localeCompare(b.label, undefined, { sensitivity: "base" }),
      );
      let selectionChanged = false;
      if (font.selected && font.selected !== font.systemDefaultValue) {
        const selectedValue = font.selected.trim();
        if (selectedValue) {
          const valueMap = new Map(
            items.map((item) => [normalizeFontKey(item.value), item.value]),
          );
          const matched = valueMap.get(normalizeFontKey(selectedValue));
          if (matched) {
            if (matched !== font.selected) {
              font.selected = matched;
              selectionChanged = true;
            }
          } else {
            items.unshift({
              value: selectedValue,
              label: formatFontLabel(selectedValue) || selectedValue,
            });
          }
        }
      }
      font.list = items;
      font.loaded = true;
      if (selectionChanged) {
        updateFontStack();
        window.electronAPI.config.set("fontFamily", font.selected);
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    font.loading = false;
  }
}

function changeFont() {
  updateFontStack();
  if (font.selected === font.systemDefaultValue) {
    window.electronAPI.config.del("fontFamily");
  } else {
    window.electronAPI.config.set("fontFamily", font.selected);
  }
}

function updateFontStack() {
  const stack = createFontStack(font.selected);
  document.documentElement.style.setProperty("--app-font-stack", stack);
  document.documentElement.style.setProperty("--el-font-family", stack);
  document.documentElement.style.setProperty("--app-font-preview", stack);
}

function createFontStack(fontName) {
  if (!fontName || fontName === font.systemDefaultValue) {
    return defaultFontStack.value;
  }
  return `${wrapFontName(fontName)}, ${defaultFontStack.value}`;
}

function wrapFontName(name) {
  if (!name) {
    return "";
  }
  const trimmed = name.trim();
  if (!trimmed) {
    return "";
  }
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed;
  }
  const escaped = trimmed.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  if (/\s/.test(escaped) || escaped.includes("'")) {
    return `"${escaped}"`;
  }
  return escaped;
}

function open_devtools() {
  window.electronAPI.openDevtools();
}

function open_about() {
  window.electronAPI.AppAbout();
}

function open_apksigner() {
  window.electronAPI
    .openFile([
      {
        name: "apksigner",
        extensions: ["*"],
      },
    ])
    .then((result) => {
      apksigner.value = result;
    });
}

function open_zipalign() {
  window.electronAPI
    .openFile([
      {
        name: "zipalign",
        extensions: ["*"],
      },
    ])
    .then((result) => {
      zipalign.value = result;
    });
}

function save_filepath() {
  if (!apksigner.value || !zipalign.value) {
    ElMessage({
      message: i18n.CheckDeficiencies,
      type: "error",
      plain: true,
    });
    return;
  } else {
    window.electronAPI.checkFileExists(apksigner.value).then((exists) => {
      if (!exists) {
        ElMessage({
          message: i18n.fileNotExists(apksigner.value),
          type: "error",
          plain: true,
        });
        return;
      }
      window.electronAPI.config.set("apksigner", apksigner.value);
      window.electronAPI.checkFileExists(zipalign.value).then((exists) => {
        if (!exists) {
          ElMessage({
            message: i18n.fileNotExists(zipalign.value),
            type: "error",
            plain: true,
          });
          return;
        }
        window.electronAPI.config.set("zipalign", zipalign.value);
        ElMessage({
          message: i18n.saveSuccess,
          type: "success",
          plain: true,
        });
      });
    });
  }
}

function open_advancedSetting() {
  openAdvancedSettings.value = true;
}

function close_advancedSetting() {
  openAdvancedSettings.value = false;
}

function openSignAdvancedSetting() {
  if (advancedSetting.value) {
    advancedSetting.value = false;
    ElMessageBox.confirm(i18n.advancedSettingWarning, i18n.advancedOptions, {
      confirmButtonText: i18n.openAdvancedOptions,
      cancelButtonText: i18n.cancel,
      confirmButtonClass: "el-button--danger",
      type: "danger",
    }).then(() => {
      advancedSetting.value = true;
      window.electronAPI.config.set("advancedSetting", true);
      emit("advancedSetting");
    });
  } else {
    window.electronAPI.config.set("advancedSetting", false);
    emit("advancedSetting");
  }
}

function clearTmpDir() {
  cleaningTmpDir.value = true;
  window.electronAPI.ClearTmpDir().then((result) => {
    if (typeof result == "boolean" && result) {
      ElMessage({
        message: i18n.cacheCleanSuccess,
        type: "success",
        plain: true,
      });
    } else {
      ElMessage({
        message: i18n.cacheCleanFailed,
        type: "error",
        plain: true,
      });
      console.error(result);
    }
    cleaningTmpDir.value = false;
  });
}

function changelanguage() {
  const currentLang = window.electronAPI.config.get("lang");
  if (lang.chooseLang != currentLang) {
    let display = null;
    for (
      let index = 0;
      index < Object.values(supportLangList).length;
      index++
    ) {
      const element = Object.values(supportLangList)[index];
      if (element.lang == lang.chooseLang) {
        display = element.display;
      }
    }
    ElMessageBox.confirm(i18n.isChangeLanguageTo(display), i18n.chooseLanguage, {
      confirmButtonText: i18n.confirm,
      cancelButtonText: i18n.cancel,
      type: "warning",
    })
      .then(() => {
        window.electronAPI.config.set("lang", lang.chooseLang);
        window.electronAPI.reloadLang();
        window.location.reload();
      })
      .catch(() => {
        lang.chooseLang = window.electronAPI.config.get("lang");
      });
  }
}

function ChangeAutoCheckUpdate() {
  if (AutoCheckUpdate.value) {
    window.electronAPI.config.set("checkUpdate", true);
  } else {
    window.electronAPI.config.set("checkUpdate", false);
  }
}

async function backupConfig() {
  try {
    const success = await window.electronAPI.backupConfig();
    if (success) {
      ElMessage({
        message: i18n.backupSuccess,
        type: "success",
        plain: true,
      });
    } else {
      ElMessage({
        message: i18n.backupError,
        type: "error",
        plain: true,
      });
    }
  } catch (error) {
    ElMessage({
      message: i18n.backupError,
      type: "error",
      plain: true,
    });
  }
}

async function restoreConfig() {
  try {
    const success = await window.electronAPI.restoreConfig();
    if (success) {
      ElMessage({
        message: i18n.restoreSuccess,
        type: "success",
        plain: true,
      });
    } else {
      ElMessage({
        message: i18n.restoreError,
        type: "error",
        plain: true,
      });
    }
  } catch (error) {
    ElMessage({
      message: i18n.restoreError,
      type: "error",
      plain: true,
    });
  }
}

const i18nService = new internationalization();
for (let i = 0; i < Object.keys(i18n).length; i++) {
  const key = Object.keys(i18n)[i];
  i18n[key] = i18nService.geti18n(key);
}

onMounted(() => {
  apksigner.value = window.electronAPI.config.get("apksigner");
  zipalign.value = window.electronAPI.config.get("zipalign");
  advancedSetting.value = window.electronAPI.config.get("advancedSetting");
  lang.chooseLang = window.electronAPI.config.get("lang");
  lang.langlist = Object.values(supportLangList);
  CheckAppStore.value = window.electronAPI.AppCheckAppStore();
  if (!CheckAppStore.value) {
    AutoCheckUpdate.value = window.electronAPI.config.get("checkUpdate");
  }
  const savedFont = window.electronAPI.config.get("fontFamily");
  if (savedFont && typeof savedFont === "string" && savedFont.trim()) {
    font.selected = savedFont;
  } else {
    font.selected = font.systemDefaultValue;
  }
  updateFontStack();
  loadFonts();
  window.electronAPI.isDevMode().then((data) => (isDevMode.value = data));
});
</script>
