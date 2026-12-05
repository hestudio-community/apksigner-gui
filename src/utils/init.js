import fs from "node:fs";
import path from "node:path";
import dayjs from "dayjs";
import { app } from "electron";

export default function () {
  // check init flag status
  if (process.env.APKSIGNERGUI_INIT === "1") return;

  // create data dir
  let tmp;
  let appdata;
  if (process.platform == "win32") {
    tmp = path.join(process.env.TEMP, "APKSignerGUI");
    appdata = path.join(process.env.APPDATA, "APKSignerGUI");
  } else if (process.platform == "linux") {
    tmp = path.join("/tmp", "APKSignerGUI");
    appdata = path.join(process.env.HOME, ".config", "APKSignerGUI");
  } else if (process.platform == "darwin") {
    tmp = path.join(process.env.HOME, "/Library/Caches", "APKSignerGUI");
    appdata = path.join(
      process.env.HOME,
      "/Library/Application Support",
      "APKSignerGUI",
    );
  }

  if (!fs.existsSync(tmp)) fs.mkdirSync(tmp, { recursive: true });
  if (!fs.existsSync(appdata)) fs.mkdirSync(appdata, { recursive: true });

  // init startinfo
  if (!process.env.APKSIGNERGUI_STARTINFO) {
    process.env.APKSIGNERGUI_STARTINFO = `${Date.now()}-${app.getVersion()}${!app.isPackaged ? "-develop" : ""}-${process.platform}-${process.arch}`;
  }

  // init log
  const logdir = path.join(appdata, "logs");
  const logfile = path.join(
    logdir,
    `${process.env.APKSIGNERGUI_STARTINFO}.log`,
  );
  process.env.APKSIGNERGUI_LOGFILE = logfile;
  if (!fs.existsSync(logdir)) fs.mkdirSync(logdir);
  if (!fs.existsSync(logfile)) {
    fs.writeFileSync(
      logfile,
      `[${dayjs().format()}][log][log] The log will be saved to ${logfile}\n`,
    );
  }

  // set inited flag
  process.env.APKSIGNERGUI_INIT = "1";
}
