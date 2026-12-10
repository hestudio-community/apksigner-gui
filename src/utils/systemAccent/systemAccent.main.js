import { execFileSync } from "node:child_process";
import { BrowserWindow, ipcMain, systemPreferences } from "electron";

export const parseAccentColor = (value) => {
  const raw = typeof value === "string" ? value.trim() : "";
  const hex = raw.replace(/^#/, "");
  if (/^[0-9a-fA-F]{8}$/.test(hex)) return `#${hex.slice(0, 6).toLowerCase()}`;
  if (/^[0-9a-fA-F]{6}$/.test(hex)) return `#${hex.toLowerCase()}`;
  return "";
};

const requireValidColor = (value, name = "defaultColor") => {
  const parsed = parseAccentColor(value);
  if (!parsed) {
    throw new TypeError(
      `[systemAccent] "${name}" must be a valid 6- or 8-digit hex color`,
    );
  }
  return parsed;
};

const readRegistryDwordHex = (keyPath, valueName) => {
  try {
    const output = execFileSync(
      "reg.exe",
      ["query", keyPath, "/v", valueName],
      {
        encoding: "utf8",
        timeout: 1000,
        windowsHide: true,
      },
    );
    const match = output.match(/\bREG_DWORD\s+0x([0-9a-fA-F]+)/);
    return match?.[1] || "";
  } catch {
    return "";
  }
};

// DWORD layout: 0xAABBGGRR
const parseAbgrDwordColor = (value) => {
  const hex = String(value || "")
    .replace(/^0x/i, "")
    .padStart(8, "0");
  if (!/^[0-9a-fA-F]{8}$/.test(hex)) return "";
  return parseAccentColor(
    `#${hex.slice(6, 8)}${hex.slice(4, 6)}${hex.slice(2, 4)}`,
  );
};

// DWORD layout: 0xAARRGGBB
const parseArgbDwordColor = (value) => {
  const hex = String(value || "")
    .replace(/^0x/i, "")
    .padStart(8, "0");
  if (!/^[0-9a-fA-F]{8}$/.test(hex)) return "";
  return parseAccentColor(`#${hex.slice(2, 8)}`);
};

const readWindowsAccentColorFromRegistry = () => {
  const dwmKey = "HKCU\\Software\\Microsoft\\Windows\\DWM";
  return (
    parseAbgrDwordColor(readRegistryDwordHex(dwmKey, "AccentColor")) ||
    parseArgbDwordColor(readRegistryDwordHex(dwmKey, "ColorizationColor"))
  );
};

export const getSystemAccentColor = ({
  defaultColor,
  logger = console,
} = {}) => {
  const fallback = requireValidColor(defaultColor);
  try {
    if (process.platform === "win32") {
      const regColor = readWindowsAccentColorFromRegistry();
      if (regColor) return regColor;
    }
    const apiColor = parseAccentColor(systemPreferences.getAccentColor?.());
    if (apiColor) return apiColor;
  } catch (error) {
    logger?.warn?.(
      `[systemAccent] Failed to read accent color: ${error?.message || String(error)}`,
    );
  }
  return fallback;
};

export const createSystemAccentService = ({
  defaultColor,
  channelPrefix = "system",
  refreshDelayMs = 150,
  logger = console,
} = {}) => {
  const fallback = requireValidColor(defaultColor);
  const getChannel = `${channelPrefix}:getAccentColor`;
  const changedChannel = `${channelPrefix}:accentColorChanged`;

  const getColor = () =>
    getSystemAccentColor({ defaultColor: fallback, logger });

  const broadcast = (candidate) => {
    const color = parseAccentColor(candidate) || fallback;
    for (const win of BrowserWindow.getAllWindows()) {
      if (win.isDestroyed()) continue;
      try {
        win.webContents.send(changedChannel, color);
      } catch {
        void 0;
      }
    }
  };

  let refreshTimer = null;
  const refresh = (candidateColor) => {
    broadcast(parseAccentColor(candidateColor) || getColor());
    if (refreshTimer) clearTimeout(refreshTimer);
    // Re-read after OS settings settle
    refreshTimer = setTimeout(() => {
      refreshTimer = null;
      broadcast(getColor());
    }, refreshDelayMs);
    refreshTimer.unref?.();
  };

  const onAccentColorChanged = (_event, newColor) => refresh(newColor);
  const onColorChanged = () => refresh();

  ipcMain.handle(getChannel, async () => getColor());
  systemPreferences.on("accent-color-changed", onAccentColorChanged);
  systemPreferences.on("color-changed", onColorChanged);

  let darwinSubId = null;
  if (process.platform === "darwin") {
    darwinSubId = systemPreferences.subscribeNotification(
      "AppleAquaColorVariantChanged",
      () => refresh(),
    );
  }

  const dispose = () => {
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = null;
    }
    ipcMain.removeHandler(getChannel);
    systemPreferences.off("accent-color-changed", onAccentColorChanged);
    systemPreferences.off("color-changed", onColorChanged);
    if (darwinSubId != null) {
      systemPreferences.unsubscribeNotification(darwinSubId);
      darwinSubId = null;
    }
  };

  return { getColor, refresh, dispose };
};
