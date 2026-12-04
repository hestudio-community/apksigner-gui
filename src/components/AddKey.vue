<template>
  <h2>{{ i18n.AddKey }}</h2>
  <el-scrollbar style="max-height: calc(100vh - 120px)">
    <div>
      <text style="font-size: smaller">{{ i18n.AddKeyTips }}</text>
    </div>
    <el-card>
      <div>
        <div>
          <text>{{ i18n.name }}</text>
          <el-input v-model="name" :placeholder="i18n.name" />
        </div>
        <br />
        <div>
          <text>{{ i18n.jksLocation }}</text>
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
        <el-button text bg type="info" @click="create.open = true">{{
          i18n.createKey
        }}</el-button>
        <el-button text bg type="primary" @click="save">{{
          i18n.save
        }}</el-button>
      </div>
    </el-card>
  </el-scrollbar>
  <div>
    <el-dialog :title="i18n.createKey" v-model="create.open">
      <el-scrollbar style="height: calc(50vh)">
        <div>
          <div>
            <text>{{ i18n.saveKeyTo }}</text>
            <el-input
              v-model="create.saveLocation"
              :placeholder="i18n.jksLocation"
              disabled
            >
              <template #append>
                <el-button @click="save_keystone">
                  <el-icon> <FolderOpened /> </el-icon
                ></el-button>
              </template>
            </el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.keyAlias }}</text>
            <el-input v-model="create.keyalias" :placeholder="i18n.keyAlias">
            </el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.keyPasswd }}</text>
            <el-input
              v-model="create.keypasswd"
              :placeholder="i18n.keyPasswd"
              type="password"
              show-password
            >
            </el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.keyPasswdAgain }}</text>
            <el-input
              v-model="create.keypasswd2"
              :placeholder="i18n.keyPasswdAgain"
              type="password"
              show-password
            >
            </el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.aliasPasswd }}</text>
            <el-input
              v-model="create.aliaspasswd"
              :placeholder="i18n.aliasPasswd"
              type="password"
              show-password
            >
            </el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.aliasPasswdAgain }}</text>
            <el-input
              v-model="create.aliaspasswd2"
              :placeholder="i18n.aliasPasswdAgain"
              type="password"
              show-password
            >
            </el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.expireDay }}</text>
            <br />
            <el-input-number
              v-model="create.year"
              :min="1"
              :precision="0"
            ></el-input-number>
          </div>
        </div>
        <div v-show="create.advancedSetting">
          <br />
          <div>
            <text>{{ i18n.name }}</text>
            <el-input
              v-model="create.advanceOptions.name"
              :placeholder="i18n.name"
            ></el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.org }}</text>
            <el-input
              v-model="create.advanceOptions.org"
              :placeholder="i18n.org"
            ></el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.orgUnit }}</text>
            <el-input
              v-model="create.advanceOptions.orgUnit"
              :placeholder="i18n.orgUnit"
            ></el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.locality }}</text>
            <el-input
              v-model="create.advanceOptions.locality"
              :placeholder="i18n.locality"
            ></el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.state }}</text>
            <el-input
              v-model="create.advanceOptions.state"
              :placeholder="i18n.state"
            ></el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.country }}</text>
            <el-input
              v-model="create.advanceOptions.country"
              :placeholder="i18n.country"
            ></el-input>
          </div>
          <br />
          <div>
            <text>{{ i18n.keyalg }}</text>
            <el-select
              v-model="create.advanceOptions.keyalg"
              :placeholder="i18n.keyalg"
            >
              <el-option label="RSA" value="RSA"></el-option>
              <el-option label="DSA" value="DSA"></el-option>
              <el-option label="EC" value="EC"></el-option>
            </el-select>
          </div>
          <br />
          <div>
            <text>{{ i18n.keysize }}</text>
            <br />
            <el-input-number
              v-model="create.advanceOptions.keysize"
              :min="1024"
              :max="8192"
              :step="256"
              :precision="0"
            ></el-input-number>
          </div>
          <br />
          <div>
            <text>{{ i18n.sigalg }}</text>
            <el-select
              v-model="create.advanceOptions.sigalg"
              :placeholder="i18n.sigalg"
            >
              <el-option
                label="SHA256withRSA"
                value="SHA256withRSA"
              ></el-option>
              <el-option
                label="SHA384withRSA"
                value="SHA384withRSA"
              ></el-option>
              <el-option
                label="SHA512withRSA"
                value="SHA512withRSA"
              ></el-option>
              <el-option label="SHA1withDSA" value="SHA1withDSA"></el-option>
            </el-select>
          </div>
        </div>
        <br />
        <div style="justify-self: end">
          <el-button text bg type="primary" @click="createKey">{{
            i18n.create
          }}</el-button>
        </div>
      </el-scrollbar>
    </el-dialog>
  </div>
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

const name = ref("");
const keystore = ref("");
const keyalias = ref("");
const keypasswd = ref("");
const i18n = reactive({
  AddKey: undefined,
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
  createKey: undefined,
  saveKeyTo: undefined,
  keyPasswdAgain: undefined,
  aliasPasswd: undefined,
  aliasPasswdAgain: undefined,
  expireDay: undefined,
  name: undefined,
  org: undefined,
  orgUnit: undefined,
  locality: undefined,
  state: undefined,
  country: undefined,
  create: undefined,
  NoSamePasswd: undefined,
  keytoolNotFound: undefined,
  keyalg: undefined,
  keysize: undefined,
  sigalg: undefined,
  fileNotExists: undefined,
  atLeast6Chars: undefined,
});
const create = reactive({
  open: false,
  saveLocation: "",
  keyalias: "",
  keypasswd: "",
  keypasswd2: "",
  aliaspasswd: "",
  aliaspasswd2: "",
  advancedSetting: false,
  year: 100,
  advanceOptions: {
    name: "",
    org: "",
    orgUnit: "",
    locality: "",
    state: "",
    country: "",
    keyalg: "RSA",
    keysize: 2048,
    sigalg: "SHA256withRSA",
  },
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

function save_keystone() {
  window.electronAPI
    .saveFile([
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
      create.saveLocation = result;
    });
}

function save() {
  if (!name.value || !keystore.value || !keyalias.value || !keypasswd.value) {
    ElMessage({
      message: i18n.CheckDeficiencies,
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
      let keyList;
      const keys = window.electronAPI.config.get("keys");
      if (keys) {
        keyList = keys;
      } else {
        keyList = {};
      }

      if (Object.keys(keyList).includes(name.value)) {
        ElMessage({
          message: i18n.HadSameKeyName,
          type: "error",
          plain: true,
        });
        return;
      } else {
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
      }
    });
  }
}

function createKey() {
  if (
    !create.keyalias ||
    !create.keypasswd ||
    !create.keypasswd2 ||
    !create.aliaspasswd ||
    !create.aliaspasswd2
  ) {
    ElMessage({
      message: i18n.CheckDeficiencies,
      type: "error",
      plain: true,
    });
  } else {
    if (create.keypasswd != create.keypasswd2) {
      ElMessage({
        message: i18n.NoSamePasswd,
        type: "error",
        plain: true,
      });
      return;
    }
    if (create.aliaspasswd != create.aliaspasswd2) {
      ElMessage({
        message: i18n.NoSamePasswd,
        type: "error",
        plain: true,
      });
      return;
    }
    if (create.keypasswd.length < 6 || create.aliaspasswd.length < 6) {
      ElMessage({
        message: i18n.atLeast6Chars,
        type: "error",
        plain: true,
      });
      return;
    } else {
      window.electronAPI.CheckJavaPath().then((result) => {
        if (result) {
          window.electronAPI
            .CreateKey(
              create.saveLocation,
              create.keypasswd,
              create.keyalias,
              create.aliaspasswd,
              Number(create.year * 365),
              create.advanceOptions.name,
              create.advanceOptions.org,
              create.advanceOptions.orgUnit,
              create.advanceOptions.locality,
              create.advanceOptions.state,
              create.advanceOptions.country,
              create.advanceOptions.keyalg,
              create.advanceOptions.keysize,
              create.advanceOptions.sigalg,
            )
            .then((res) => {
              if (res === true) {
                ElMessage({
                  message: i18n.saveSuccess,
                  type: "success",
                  plain: true,
                });
                create.open = false;
              } else {
                ElMessage({
                  message: res,
                  type: "error",
                  plain: true,
                });
              }
            })
            .catch((err) => {
              ElMessage({
                message: err,
                type: "error",
                plain: true,
              });
            });
        } else {
          ElMessage({
            message: i18n.keytoolNotFound,
            type: "error",
            plain: true,
          });
        }
      });
    }
  }
}

const i18nService = new internationalization();
for (let i = 0; i < Object.keys(i18n).length; i++) {
  const key = Object.keys(i18n)[i];
  i18n[key] = i18nService.geti18n(key);
}

onMounted(() => {
  const advancedSetting = window.electronAPI.config.get("advancedSetting");
  if (advancedSetting) {
    create.advancedSetting = advancedSetting;
  }
});
</script>
