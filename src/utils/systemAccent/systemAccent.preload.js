import { ipcRenderer } from "electron";

export const createSystemAccentBridge = ({ channelPrefix = "system" } = {}) => {
  const getChannel = `${channelPrefix}:getAccentColor`;
  const changedChannel = `${channelPrefix}:accentColorChanged`;

  return {
    getAccentColor: () => ipcRenderer.invoke(getChannel),
    onAccentColorChanged: (callback) => {
      if (typeof callback !== "function") return () => {};
      const handler = (_event, color) => callback(color);
      ipcRenderer.on(changedChannel, handler);
      return () => ipcRenderer.removeListener(changedChannel, handler);
    },
  };
};
