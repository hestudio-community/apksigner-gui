<template>
  <el-card>
    <div>
      <text>{{ i18n.apkLocation }}</text>
    </div>
    <br />
    <div>
      <el-input v-model="input_apk" clearable :placeholder="i18n.apkLocation">
        <template #append>
          <el-button @click="open_input_apk">
            <el-icon><FolderOpened /></el-icon>
          </el-button>
        </template>
      </el-input>
    </div>
  </el-card>
  <div v-if="advancedSetting">
    <el-card>
      <div>
        <text>{{ i18n.minAndroidApi }}</text>
      </div>
      <br />
      <div style="display: flex; flex-direction: row; align-items: center">
        <el-checkbox
          v-model="api.auto.min"
          :label="i18n.autoDecideMinSDK"
          style="margin: 3px"
        />
        <el-popover
          placement="right"
          width="30vw"
          style="max-width: fit-content"
          trigger="hover"
          :content="i18n.minSDKTooltip"
        >
          <template #reference>
            <el-icon>
              <QuestionFilled />
            </el-icon>
          </template>
        </el-popover>
        <el-input
          v-model="api.min"
          v-if="!api.auto.min"
          type="number"
          placeholder="Min SDK"
          style="margin: 3px"
        />
      </div>
      <div style="display: flex; flex-direction: row; align-items: center">
        <el-checkbox
          v-model="api.auto.max"
          :label="i18n.autoDecideMaxSDK"
          style="margin: 3px"
        />
        <el-popover
          placement="right"
          width="30vw"
          style="max-width: fit-content"
          trigger="hover"
          :content="i18n.maxSDKTooltip"
        >
          <template #reference>
            <el-icon>
              <QuestionFilled />
            </el-icon>
          </template>
        </el-popover>
        <el-input
          v-model="api.max"
          v-if="!api.auto.max"
          type="number"
          placeholder="Max SDK"
          style="margin: 3px"
        />
      </div>
    </el-card>
    <el-card>
      <div
        style="
          display: flex;
          flex-direction: row;
          justify-content: space-between;
        "
      >
        <text>{{ i18n.signingScheme }}</text>
        <el-popover
          placement="left"
          width="30vw"
          style="max-width: fit-content"
          trigger="hover"
          :content="i18n.signingSchemeTooltip"
        >
          <template #reference>
            <el-icon>
              <QuestionFilled />
            </el-icon>
          </template>
        </el-popover>
      </div>
      <br />
      <div>
        <el-checkbox
          v-model="signplan.auto"
          :label="i18n.autoDecideScheme"
          style="margin: 3px"
        />
        <div v-if="!signplan.auto" style="margin-top: 10px">
          <text>{{ i18n.selectScheme }}</text>
          <el-checkbox-group v-model="signplan.plans">
            <el-checkbox label="V1" value="V1" />
            <el-checkbox label="V2" value="V2" />
            <el-checkbox label="V3" value="V3" />
            <el-checkbox label="V4" value="V4" />
          </el-checkbox-group>
        </div>
      </div>
    </el-card>
    <el-card>
      <div
        style="
          display: flex;
          flex-direction: row;
          justify-content: space-between;
        "
      >
        <text>{{ i18n.zipalignTitle }}</text>
        <el-popover
          placement="right"
          width="30vw"
          style="max-width: fit-content"
          trigger="hover"
          :content="i18n.zipalignTooltip"
        >
          <template #reference>
            <el-icon>
              <QuestionFilled />
            </el-icon>
          </template>
        </el-popover>
      </div>
      <br />
      <div>
        <el-checkbox
          v-model="zipalign.status"
          :label="i18n.useZipalign"
          style="margin: 3px"
        />
      </div>
      <br v-if="zipalign.status" />
      <div v-if="zipalign.status">
        <div style="align-items: center">
          <text style="margin: 3px">{{ i18n.pageSize }}</text>
          <el-select
            v-model="zipalign.config.P"
            :placeholder="i18n.pageSize"
            style="width: 240px"
          >
            <el-option
              v-for="item in zipalign.options.P"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        <br />
        <div>
          <el-checkbox
            v-model="zipalign.config.Zopfli"
            :label="i18n.useZopfliRecompress"
            style="margin: 3px"
          />
        </div>
      </div>
    </el-card>
  </div>
  <el-card v-if="!output.rewrite">
    <div>
      <text>{{ i18n.exportApkTo }}</text>
    </div>
    <br />
    <div>
      <el-input
        v-model="output.path"
        clearable
        :placeholder="i18n.exportApkTo"
        disabled
      >
        <template #append>
          <el-button @click="save_apk">
            <el-icon><FolderOpened /></el-icon>
          </el-button>
        </template>
      </el-input>
    </div>
  </el-card>
  <el-card>
    <div
      style="
        justify-content: space-between;
        display: flex;
        flex-direction: row;
        width: 100%;
      "
    >
      <div>
        <el-checkbox v-model="output.rewrite" :label="i18n.overwriteOriginal" />
        <el-checkbox v-model="output.showSignLog" :label="i18n.showLog" />
      </div>
      <div>
        <el-button text bg type="primary" :loading="sign" @click="signButton">
          {{ i18n.sign }}
        </el-button>
      </div>
    </div>
    <br v-if="output.showSignLog" />
    <div v-if="output.showSignLog">
      <text>{{ stdout }}</text>
    </div>
  </el-card>
</template>

<style></style>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { FolderOpened, QuestionFilled } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import { internationalization } from "../utils/i18nServices/client.js";

const props = defineProps({
  keyname: {
    type: String,
    required: true,
  },
  advancedSetting: {
    type: Boolean,
    required: true,
  },
});

const input_apk = ref("");
const api = reactive({
  auto: {
    min: true,
    max: true,
  },
  min: 1,
  max: 1,
});
const signplan = reactive({
  auto: true,
  plans: [],
});
const zipalign = reactive({
  status: false,
  config: {
    P: 16,
    Zopfli: false,
  },
  options: {
    P: [
      {
        value: 4,
        label: "4KiB",
      },
      {
        value: 16,
        label: "16KiB",
      },
      {
        value: 64,
        label: "64KiB",
      },
    ],
  },
});
const output = reactive({
  rewrite: true,
  path: "",
  showSignLog: false,
});
const sign = ref(false);
const stdout = ref("");
const i18n = reactive({
  apkLocation: undefined,
  minAndroidApi: undefined,
  autoDecideMinSDK: undefined,
  minSDKTooltip: undefined,
  autoDecideMaxSDK: undefined,
  maxSDKTooltip: undefined,
  signingScheme: undefined,
  signingSchemeTooltip: undefined,
  autoDecideScheme: undefined,
  selectScheme: undefined,
  zipalignTitle: undefined,
  zipalignTooltip: undefined,
  useZipalign: undefined,
  pageSize: undefined,
  useZopfliRecompress: undefined,
  exportApkTo: undefined,
  overwriteOriginal: undefined,
  showLog: undefined,
  sign: undefined,
  CheckDeficiencies: undefined,
  signSuccess: undefined,
  signFailed: undefined,
  noApksignerLocation: undefined,
  noZipalignLocation: undefined,
  fileNotExists: undefined,
});

function open_input_apk() {
  window.electronAPI
    .openFile([
      {
        name: "APK",
        extensions: ["apk"],
      },
    ])
    .then((result) => {
      input_apk.value = result;
    });
}

function save_apk() {
  window.electronAPI
    .saveFile([
      {
        name: "APK",
        extensions: ["apk"],
      },
    ])
    .then((result) => {
      output.path = result;
    });
}

function signButton() {
  sign.value = true;
  stdout.value = "";

  // 1. Validate input
  if (!input_apk.value) {
    ElMessage({
      message: i18n.CheckDeficiencies,
      type: "error",
      plain: true,
    });
    sign.value = false;
    return;
  }

  // 2. Check if file exists
  window.electronAPI.checkFileExists(input_apk.value).then((exists) => {
    if (!exists) {
      ElMessage({
        message: i18n.fileNotExists(input_apk.value),
        type: "error",
        plain: true,
      });
      sign.value = false;
      return;
    }

    // 3. Copy to temporary directory
    window.electronAPI.CopyToTmp(input_apk.value).then((tmpPath) => {
      const key = window.electronAPI.config.get("keys")[props.keyname];
      const apksigner = window.electronAPI.config.get("apksigner");
      const zipalignPath = window.electronAPI.config.get("zipalign");

      // Validate apksigner path
      if (!apksigner) {
        ElMessage({
          message: i18n.noApksignerLocation,
          type: "error",
          plain: true,
        });
        sign.value = false;
        return;
      }

      // Validate output path if not overwriting
      if (!output.rewrite && !output.path) {
        ElMessage({
          message: i18n.CheckDeficiencies,
          type: "error",
          plain: true,
        });
        sign.value = false;
        return;
      }

      // 4. Build options object
      const options = {
        apkPath: tmpPath,
        outputPath: output.rewrite ? input_apk.value : output.path,
        overwrite: output.rewrite,
        keystore: key.keystore,
        keyAlias: key.keyalias,
        keyPassword: key.keypasswd,
        apksignerPath: apksigner,
      };

      // 5. Add advanced settings
      if (props.advancedSetting) {
        if (!api.auto.min) {
          options.minSdkVersion = api.min;
        }
        if (!api.auto.max) {
          options.maxSdkVersion = api.max;
        }

        if (!signplan.auto) {
          options.v1SigningEnabled = signplan.plans.includes("V1");
          options.v2SigningEnabled = signplan.plans.includes("V2");
          options.v3SigningEnabled = signplan.plans.includes("V3");
          options.v4SigningEnabled = signplan.plans.includes("V4");
        }

        if (zipalign.status) {
          if (!zipalignPath) {
            ElMessage({
              message: i18n.noZipalignLocation,
              type: "error",
              plain: true,
            });
            sign.value = false;
            return;
          }
          options.useZipalign = true;
          options.zipalignPath = zipalignPath;
          options.pageSize = zipalign.config.P;
          options.useZopfli = zipalign.config.Zopfli;
        }
      }

      // 6. Call signing service
      window.electronAPI
        .SignAPK(options)
        .then((outputStdout) => {
          stdout.value += outputStdout;
          sign.value = false;
          ElMessage({
            message: i18n.signSuccess,
            type: "success",
            plain: true,
          });
        })
        .catch((error) => {
          stdout.value += error;
          sign.value = false;
          ElMessage({
            message: i18n.signFailed,
            type: "error",
            plain: true,
          });
        });
    });
  });
}

const i18nService = new internationalization();
for (let i = 0; i < Object.keys(i18n).length; i++) {
  const key = Object.keys(i18n)[i];
  i18n[key] = i18nService.geti18n(key);
}

onMounted(() => {});
</script>
