export const parseAccentColor = (value) => {
  const raw = typeof value === "string" ? value.trim() : "";
  const hex = raw.replace(/^#/, "");
  if (/^[0-9a-fA-F]{8}$/.test(hex)) return `#${hex.slice(0, 6).toLowerCase()}`;
  if (/^[0-9a-fA-F]{6}$/.test(hex)) return `#${hex.toLowerCase()}`;
  return "";
};

export const getSystemAccentColor = async ({
  api = window.electronAPI?.system,
} = {}) => {
  if (!api?.getAccentColor) return null;
  try {
    const color = await api.getAccentColor();
    return parseAccentColor(color) || null;
  } catch {
    return null;
  }
};

export const watchSystemAccentColor = (
  onChange,
  { api = window.electronAPI?.system, immediate = true } = {},
) => {
  if (typeof onChange !== "function") return () => {};

  let disposed = false;
  let lastColor = "";

  const emit = (rawColor) => {
    if (disposed) return;
    const color = parseAccentColor(rawColor);
    if (!color || color === lastColor) return;
    lastColor = color;
    onChange(color);
  };

  if (immediate) {
    getSystemAccentColor({ api }).then(emit);
  }

  const unsubscribe = api?.onAccentColorChanged?.(emit) || (() => {});

  return () => {
    disposed = true;
    unsubscribe();
  };
};
