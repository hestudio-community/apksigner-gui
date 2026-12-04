<template>
  <h2>{{ i18n.editKey }}</h2>
  <el-scrollbar style="max-height: calc(100vh - 120px)">
    <el-card>
      <div>
        <div>
          <text>{{ i18n.name }}</text>
          <el-input v-model="name" :placeholder="i18n.name" />
        </div>
        <br />
        <div>
          <text>{{ i18n.name }}</text>
          <el-input v-model="keystore" :placeholder="i18n.jksLocation">
            <template #append>
              <el-button @click="open_keystore">
                <el-icon> <FolderOpened /> </el-icon
              ></el-button>
            </template>
          </el-input>
        </div>
        <br />
        <div>
          <text>{{ i18n.keyAlias }}</text>
          <el-input v-model="keyalias" :placeholder="i18n.keyAlias" />
        </div>
        <br />
        <div>
          <text>{{ i18n.keyPasswd }}</text>
          <el-input
            v-model="keypasswd"
            :placeholder="i18n.keyPasswd"
            type="password"
            show-password
          />
        </div>
      </div>
      <br />
      <div style="justify-self: end">
        <el-button text bg type="primary" @click="save">{{
          i18n.save
        }}</el-button>
      </div>
    </el-card>
  </el-scrollbar>
</template>

<style>
.el-input {
  margin-top: 5px;
}
</style>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { FolderOpened } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import { internationalization } from "../utils/i18nServices/client.js";

const props = defineProps({
  keyname: {
    type: String,
    required: true,
  },
});

const name = ref("");
const keystore = ref("");
const keyalias = ref("");
const keypasswd = ref("");
const i18n = reactive({
  editKey: undefined,
  AddKeyTips: undefined,
  name: undefined,
  jksLocation: undefined,
  keyAlias: undefined,
  keyPasswd: undefined,
  save: undefined,
  saveSuccess: undefined,
  keyStore: undefined,
  AllFiles: undefined,
  CheckDeficiencies: undefined,
  HadSameKeyName: undefined,
  fileNotExists: undefined,
  atLeast6Chars: undefined,
});

function open_keystore() {
  window.electronAPI
    .openFile([
      {
        name: i18n.keyStore,
        extensions: ["jks", "keystore"],
      },
      {
        name: i18n.AllFiles,
        extensions: ["*"],
      },
    ])
    .then((result) => {
      keystore.value = result;
    });
}

function save() {
  if (!name.value || !keystore.value || !keyalias.value || !keypasswd.value) {
    ElMessage({
      message: i18n.HadSameKeyName,
      type: "error",
      plain: true,
    });
  } else {
    if (keypasswd.value.length < 6) {
      ElMessage({
        message: i18n.atLeast6Chars,
        type: "error",
        plain: true,
      });
      return;
    }
    window.electronAPI.checkFileExists(keystore.value).then((exists) => {
      if (!exists) {
        ElMessage({
          message: i18n.fileNotExists(keystore.value),
          type: "error",
          plain: true,
        });
        return;
      }
      const keyList = window.electronAPI.config.get("keys");
      if (name.value != props.keyname) {
        delete keyList[props.keyname];
      }
      keyList[name.value] = {
        type: 1,
        keystore: keystore.value,
        keyalias: keyalias.value,
        keypasswd: keypasswd.value,
      };
      window.electronAPI.config.set("keys", keyList);
      ElMessage({
        message: i18n.saveSuccess,
        type: "success",
        plain: true,
      });
    });
  }
}

const i18nService = new internationalization();
for (let i = 0; i < Object.keys(i18n).length; i++) {
  const key = Object.keys(i18n)[i];
  i18n[key] = i18nService.geti18n(key);
}

onMounted(() => {
  const keyInfo = window.electronAPI.config.get("keys")[props.keyname];
  name.value = props.keyname;
  keystore.value = keyInfo.keystore;
  keyalias.value = keyInfo.keyalias;
  keypasswd.value = keyInfo.keypasswd;
});
</script>
