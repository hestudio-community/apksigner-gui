/**
 * Crowdin Custom Bundle Generator
 *
 * Generates APKSignerGUI i18n ES module files (`export default { ... };`)
 * from Crowdin bundle strings.
 *
 * - Plain strings are emitted as double-quoted JS string literals.
 * - Strings containing `${param}` placeholders in source text are emitted as
 *   arrow functions returning a template literal:
 *     key: (param) => {
 *       return `...${param}...`;
 *     },
 *
 * Crowdin sandbox globals:
 *   - Input:  `strings` (Array), `languageId` (string), `projectId` (number)
 *   - Output: `content` (string), `error` (string)
 */
(() => {
  const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
  const PLACEHOLDER_RE = /\$\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}/g;

  function extractParams(text) {
    if (typeof text !== "string" || !text.includes("${")) {
      return [];
    }
    const params = [];
    const seen = new Set();
    PLACEHOLDER_RE.lastIndex = 0;
    let match;
    while ((match = PLACEHOLDER_RE.exec(text)) !== null) {
      const name = match[1];
      if (!seen.has(name)) {
        seen.add(name);
        params.push(name);
      }
    }
    return params;
  }

  function extractTextValue(val) {
    if (typeof val === "string") {
      return val;
    }
    if (val && typeof val === "object") {
      if (typeof val.other === "string") return val.other;
      const values = Object.values(val).filter((v) => typeof v === "string");
      if (values.length > 0) return values[0];
    }
    return null;
  }

  function resolveSourceText(stringObj) {
    if (!stringObj || typeof stringObj !== "object") return "";
    const text = extractTextValue(stringObj.text);
    return text !== null ? text : "";
  }

  function resolveTranslatedText(stringObj, langId) {
    if (!stringObj || typeof stringObj !== "object") return "";

    if (
      stringObj.translations &&
      typeof stringObj.translations === "object" &&
      !Array.isArray(stringObj.translations)
    ) {
      let entry = null;
      if (
        langId &&
        Object.prototype.hasOwnProperty.call(stringObj.translations, langId)
      ) {
        entry = stringObj.translations[langId];
      } else {
        const langKeys = Object.keys(stringObj.translations);
        if (langKeys.length > 0) {
          entry = stringObj.translations[langKeys[0]];
        }
      }

      if (typeof entry === "string" && entry.length > 0) {
        return entry;
      }
      if (entry && typeof entry === "object") {
        if (!(entry.status === "untranslated" && !entry.text)) {
          const translated = extractTextValue(entry.text);
          if (translated !== null && translated.length > 0) {
            return translated;
          }
        }
      }
    }

    return resolveSourceText(stringObj);
  }

  function normalizeCrowdinEscapes(text) {
    if (typeof text !== "string" || !text.includes("\\")) {
      return text;
    }
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "\\" && i + 1 < text.length) {
        const next = text[i + 1];
        switch (next) {
          case "\\":
            out += "\\";
            i++;
            continue;
          case "n":
            out += "\n";
            i++;
            continue;
          case "r":
            out += "\r";
            i++;
            continue;
          case "t":
            out += "\t";
            i++;
            continue;
          case '"':
            out += '"';
            i++;
            continue;
          case "'":
            out += "'";
            i++;
            continue;
          case "`":
            out += "`";
            i++;
            continue;
          default:
            out += ch;
            continue;
        }
      }
      out += ch;
    }
    return out;
  }

  function serializeTemplateLiteral(text, allowedParams) {
    const paramSet = new Set(allowedParams);
    let out = "`";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "\\") {
        out += "\\\\";
      } else if (ch === "`") {
        out += "\\`";
      } else if (ch === "\r") {
        out += "\\r";
      } else if (ch === "\n") {
        out += "\\n";
      } else if (ch === "$" && text[i + 1] === "{") {
        const closeIdx = text.indexOf("}", i + 2);
        if (closeIdx !== -1) {
          const expr = text.slice(i + 2, closeIdx).trim();
          if (paramSet.has(expr)) {
            out += "${" + expr + "}";
            i = closeIdx;
            continue;
          }
        }
        out += "\\$";
      } else {
        out += ch;
      }
    }
    out += "`";
    return out;
  }

  function formatPropertyKey(key) {
    return IDENT_RE.test(key) ? key : JSON.stringify(key);
  }

  try {
    if (!Array.isArray(strings)) {
      throw new Error("Crowdin global `strings` is not an array.");
    }

    const langId =
      typeof languageId === "string" && languageId ? languageId : null;
    const lines = ["export default {"];

    for (const s of strings) {
      if (!s || typeof s.identifier !== "string" || !s.identifier) {
        continue;
      }

      const sourceText = resolveSourceText(s);
      const translatedText = normalizeCrowdinEscapes(
        resolveTranslatedText(s, langId),
      );
      const propKey = formatPropertyKey(s.identifier);

      // Determine function parameters from source text first so parameter order
      // always matches the caller, even if a translation reorders placeholders.
      let params = extractParams(sourceText);
      if (params.length === 0 && !sourceText) {
        params = extractParams(translatedText);
      }

      if (params.length > 0) {
        const templateLiteral = serializeTemplateLiteral(
          translatedText,
          params,
        );
        lines.push(`  ${propKey}: (${params.join(", ")}) => {`);
        lines.push(`    return ${templateLiteral};`);
        lines.push("  },");
      } else {
        lines.push(`  ${propKey}: ${JSON.stringify(translatedText)},`);
      }
    }

    lines.push("};");
    content = lines.join("\n") + "\n";
  } catch (err) {
    error = `Failed to generate i18n JS bundle: ${err instanceof Error ? err.message : String(err)}`;
  }
})();
