/**
 * @file log.js
 * @description This file is used to standardize and store logs for debugging purposes.
 */
import dayjs from "dayjs";
import { app } from "electron";
import path from "node:path";
import fs from "node:fs";
import init from "./init";
import { waitForDebugger } from "node:inspector";

export class _log {
  /**
   *
   * @param {string} module Enter the module you are calling. If you are calling `utils/storage.js`, enter `storage`.
   */
  constructor(module) {
    this.module = module;
    this._loadTimers = Object.create(null);
    init();
  }

  log(log) {
    const l = `[${dayjs().format()}][${this.module}][log] ${log}`;
    fs.appendFileSync(process.env.APKSIGNERGUI_LOGFILE, `${l}\n`);
    console.log(l);
  }

  debug(log) {
    if (!/^\d+(\.\d+)*$/.test(app.getVersion()) | !app.isPackaged) {
      const l = `[${dayjs().format()}][${this.module}][debug] ${log}`;
      fs.appendFileSync(process.env.APKSIGNERGUI_LOGFILE, `${l}\n`);
      console.debug(l);
    }
  }
  info(log) {
    const l = `[${dayjs().format()}][${this.module}][info] ${log}`;
    fs.appendFileSync(process.env.APKSIGNERGUI_LOGFILE, `${l}\n`);
    console.info(l);
  }

  warn(log) {
    const l = `[${dayjs().format()}][${this.module}][warn] ${log}`;
    fs.appendFileSync(process.env.APKSIGNERGUI_LOGFILE, `${l}\n`);
    console.warn(l);
  }

  error(log) {
    const l = `[${dayjs().format()}][${this.module}][error] ${log}`;
    fs.appendFileSync(process.env.APKSIGNERGUI_LOGFILE, `${l}\n`);
    console.error(l);
  }

  startload(submodule) {
    this._loadTimers[submodule] = performance.now();
    this.log(`Loading ${submodule}`);
  }

  endload(submodule) {
    const start = this._loadTimers[submodule];
    let duration = null;

    if (typeof start === "number") {
      duration = performance.now() - start;
      delete this._loadTimers[submodule];
    }
    if (duration != null) {
      this.log(`Loading complete ${submodule} (${duration.toFixed(3)} ms)`);
    } else {
      this.log(`Loading complete ${submodule}`);
    }
  }
}
