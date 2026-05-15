(function () {
  const I18N = {
    zh: {
      eyebrow: "模型价格配置",
      heroCopy:
        "请先打开官方价格页面自行确认最新价格，再把本地模型价格维护到 config/pricing.json。",
      backLabel: "返回入口",
      backButton: "返回用量看板",
      languageLabel: "语言",
      configLabel: "配置文件",
      ruleLabel: "规则",
      ruleTitle: "仅支持手动定价",
      ruleDetail:
        "本页面不会自动抓取价格，只会保存你自己的本地价格假设，并据此重算历史估算费用。",
      linksTitle: "官方价格入口",
      linksDesc: "打开供应商官方页面查看价格，再手动填写到本地配置中。",
      configTitle: "价格配置",
      configDesc: "支持新增、编辑、复制、删除、导入、导出、恢复模板，并在保存后自动重建看板。",
      loading: "正在加载价格配置...",
      addModel: "新增模型",
      saveAndRebuild: "保存并重建",
      exportPricing: "导出 pricing.json",
      importPricing: "导入 pricing.json",
      resetTemplate: "恢复默认模板",
      provider: "供应商",
      modelName: "模型名称",
      currency: "币种",
      inputPrice: "输入价格 / 每 1M Tokens",
      cachedInputPrice: "缓存输入价格 / 每 1M Tokens",
      outputPrice: "输出价格 / 每 1M Tokens",
      reasoningPrice: "推理价格 / 每 1M Tokens",
      pricingUrl: "官方价格链接",
      sourceType: "来源类型",
      updatedAt: "更新时间",
      notes: "备注",
      actions: "操作",
      copy: "复制",
      delete: "删除",
      placeholderUpdatedAt: "2026-05-15 10:00:00",
      loadSuccess: "已加载 {count} 条价格配置。",
      addRow: "已新增一条空白价格配置。",
      saving: "正在保存价格配置并重建看板...",
      importing: "正在导入价格配置...",
      resetting: "正在恢复默认模板...",
      saveFailed: "保存失败。",
      importFailed: "导入失败。",
      resetFailed: "恢复失败。",
      loadFailed: "加载价格配置失败。",
    },
    en: {
      eyebrow: "Model Pricing Settings",
      heroCopy:
        "Open the official pricing page first, verify the latest price yourself, then maintain local model prices in config/pricing.json.",
      backLabel: "Navigation",
      backButton: "Back to Usage Dashboard",
      languageLabel: "Language",
      configLabel: "Config File",
      ruleLabel: "Rule",
      ruleTitle: "Manual pricing only",
      ruleDetail:
        "This page never fetches prices automatically. It only stores your local pricing assumptions and rebuilds historical estimates.",
      linksTitle: "Official Pricing Links",
      linksDesc: "Open the official provider page, verify the current price, and fill it in manually.",
      configTitle: "Pricing Config",
      configDesc: "Add, edit, copy, delete, import, export, reset, and save model pricing, then rebuild the dashboard.",
      loading: "Loading pricing config...",
      addModel: "Add Model",
      saveAndRebuild: "Save and Rebuild",
      exportPricing: "Export pricing.json",
      importPricing: "Import pricing.json",
      resetTemplate: "Restore Default Template",
      provider: "Provider",
      modelName: "Model Name",
      currency: "Currency",
      inputPrice: "Input Price per 1M Tokens",
      cachedInputPrice: "Cached Input Price per 1M Tokens",
      outputPrice: "Output Price per 1M Tokens",
      reasoningPrice: "Reasoning Price per 1M Tokens",
      pricingUrl: "Pricing URL",
      sourceType: "Source Type",
      updatedAt: "Updated At",
      notes: "Notes",
      actions: "Actions",
      copy: "Copy",
      delete: "Delete",
      placeholderUpdatedAt: "2026-05-15 10:00:00",
      loadSuccess: "Loaded {count} pricing entries.",
      addRow: "Added a new blank pricing row.",
      saving: "Saving pricing config and rebuilding dashboard...",
      importing: "Importing pricing config...",
      resetting: "Resetting pricing config...",
      saveFailed: "Save failed.",
      importFailed: "Import failed.",
      resetFailed: "Reset failed.",
      loadFailed: "Unable to load pricing config.",
    },
  };

  const PROVIDER_LINKS = [
    { provider: "OpenAI", url: "https://openai.com/api/pricing/" },
    { provider: "Anthropic", url: "https://www.anthropic.com/pricing" },
    { provider: "Zhipu / GLM", url: "https://bigmodel.cn/pricing" },
    { provider: "Z.AI", url: "https://docs.z.ai/guides/overview/pricing" },
    { provider: "Xiaomi MiMo", url: "https://platform.xiaomi.com/mimo" },
    { provider: "DeepSeek", url: "https://api-docs.deepseek.com/quick_start/pricing" },
    { provider: "Alibaba Qwen / Bailian", url: "https://bailian.console.aliyun.com/" },
    { provider: "Volcengine Ark", url: "https://www.volcengine.com/product/ark" },
    { provider: "SiliconFlow", url: "https://siliconflow.cn/pricing" },
  ];

  let currentLang = localStorage.getItem("agentscope-lang") || "zh";
  let pricingConfig = { comment: "", entries: [] };

  function t(key, vars) {
    let text = I18N[currentLang][key] || key;
    if (vars) {
      Object.entries(vars).forEach(([name, value]) => {
        text = text.replace(`{${name}}`, String(value));
      });
    }
    return text;
  }

  function setStatus(message, kind) {
    const node = document.getElementById("pricingStatus");
    node.textContent = message;
    node.classList.remove("is-error", "is-success");
    if (kind) {
      node.classList.add(kind);
    }
  }

  function applyStaticTexts() {
    document.getElementById("pricingEyebrow").textContent = t("eyebrow");
    document.getElementById("pricingHeroCopy").innerHTML =
      `${t("heroCopy").replace("config/pricing.json", "<code>config/pricing.json</code>")}`;
    document.getElementById("pricingBackLabel").textContent = t("backLabel");
    document.getElementById("pricingBackButton").textContent = t("backButton");
    document.getElementById("pricingLanguageLabel").textContent = t("languageLabel");
    document.getElementById("pricingConfigLabel").textContent = t("configLabel");
    document.getElementById("pricingRuleLabel").textContent = t("ruleLabel");
    document.getElementById("pricingRuleTitle").textContent = t("ruleTitle");
    document.getElementById("pricingRuleDetail").textContent = t("ruleDetail");
    document.getElementById("providerLinksTitle").textContent = t("linksTitle");
    document.getElementById("providerLinksDesc").textContent = t("linksDesc");
    document.getElementById("pricingConfigTitle").textContent = t("configTitle");
    document.getElementById("pricingConfigDesc").textContent = t("configDesc");
    document.getElementById("addEntryBtn").textContent = t("addModel");
    document.getElementById("savePricingBtn").textContent = t("saveAndRebuild");
    document.getElementById("exportPricingBtn").textContent = t("exportPricing");
    document.getElementById("importPricingLabel").textContent = t("importPricing");
    document.getElementById("resetPricingBtn").textContent = t("resetTemplate");
    document.getElementById("thProvider").textContent = t("provider");
    document.getElementById("thModelName").textContent = t("modelName");
    document.getElementById("thCurrency").textContent = t("currency");
    document.getElementById("thInputPrice").textContent = t("inputPrice");
    document.getElementById("thCachedInputPrice").textContent = t("cachedInputPrice");
    document.getElementById("thOutputPrice").textContent = t("outputPrice");
    document.getElementById("thReasoningPrice").textContent = t("reasoningPrice");
    document.getElementById("thPricingUrl").textContent = t("pricingUrl");
    document.getElementById("thSourceType").textContent = t("sourceType");
    document.getElementById("thUpdatedAt").textContent = t("updatedAt");
    document.getElementById("thNotes").textContent = t("notes");
    document.getElementById("thActions").textContent = t("actions");
    document.getElementById("pricingLangZh").classList.toggle("is-active", currentLang === "zh");
    document.getElementById("pricingLangEn").classList.toggle("is-active", currentLang === "en");
  }

  function renderProviderLinks() {
    document.getElementById("providerLinks").innerHTML = PROVIDER_LINKS.map(
      (item) => `
        <article class="provider-link-card">
          <strong>${item.provider}</strong>
          <a href="${item.url}" target="_blank" rel="noreferrer">${item.url}</a>
        </article>
      `,
    ).join("");
  }

  function createEmptyEntry() {
    return {
      provider: "",
      modelName: "",
      currency: "USD",
      inputPricePer1M: "",
      cachedInputPricePer1M: "",
      outputPricePer1M: "",
      reasoningPricePer1M: "",
      pricingUrl: "",
      sourceType: "user-custom",
      updatedAt: "",
      notes: "",
    };
  }

  function asInputValue(value) {
    return value == null ? "" : String(value);
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeNumber(value) {
    if (value === "" || value == null) {
      return null;
    }
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function renderRows() {
    const body = document.getElementById("pricingTableBody");
    body.innerHTML = pricingConfig.entries.map((entry, index) => {
      return `
        <tr data-entry-index="${index}">
          <td><input data-field="provider" value="${escapeHtml(entry.provider)}" /></td>
          <td><input data-field="modelName" value="${escapeHtml(entry.modelName)}" /></td>
          <td>
            <select data-field="currency">
              <option value="USD" ${entry.currency === "USD" ? "selected" : ""}>USD</option>
              <option value="CNY" ${entry.currency === "CNY" ? "selected" : ""}>CNY</option>
            </select>
          </td>
          <td><input data-field="inputPricePer1M" type="number" step="0.000001" value="${asInputValue(entry.inputPricePer1M)}" /></td>
          <td><input data-field="cachedInputPricePer1M" type="number" step="0.000001" value="${asInputValue(entry.cachedInputPricePer1M)}" /></td>
          <td><input data-field="outputPricePer1M" type="number" step="0.000001" value="${asInputValue(entry.outputPricePer1M)}" /></td>
          <td><input data-field="reasoningPricePer1M" type="number" step="0.000001" value="${asInputValue(entry.reasoningPricePer1M)}" /></td>
          <td><input data-field="pricingUrl" value="${escapeHtml(entry.pricingUrl)}" /></td>
          <td>
            <select data-field="sourceType">
              <option value="official" ${entry.sourceType === "official" ? "selected" : ""}>official</option>
              <option value="user-custom" ${entry.sourceType === "user-custom" ? "selected" : ""}>user-custom</option>
              <option value="estimated" ${entry.sourceType === "estimated" ? "selected" : ""}>estimated</option>
            </select>
          </td>
          <td><input data-field="updatedAt" value="${escapeHtml(entry.updatedAt || "")}" placeholder="${t("placeholderUpdatedAt")}" /></td>
          <td><textarea data-field="notes">${escapeHtml(entry.notes || "")}</textarea></td>
          <td>
            <div class="row-actions">
              <button class="utility-btn" type="button" data-copy-row="${index}">${t("copy")}</button>
              <button class="utility-btn ghost-btn" type="button" data-delete-row="${index}">${t("delete")}</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    body.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", onFieldInput);
      field.addEventListener("change", onFieldInput);
    });

    body.querySelectorAll("[data-copy-row]").forEach((button) => {
      button.addEventListener("click", function () {
        const index = Number(this.getAttribute("data-copy-row"));
        const source = pricingConfig.entries[index];
        pricingConfig.entries.splice(index + 1, 0, {
          ...source,
          modelName: `${source.modelName} Copy`,
          updatedAt: "",
        });
        renderRows();
      });
    });

    body.querySelectorAll("[data-delete-row]").forEach((button) => {
      button.addEventListener("click", function () {
        const index = Number(this.getAttribute("data-delete-row"));
        pricingConfig.entries.splice(index, 1);
        renderRows();
      });
    });
  }

  function onFieldInput(event) {
    const target = event.target;
    const row = target.closest("tr");
    if (!row) {
      return;
    }

    const index = Number(row.getAttribute("data-entry-index"));
    const field = target.getAttribute("data-field");
    if (!field) {
      return;
    }

    pricingConfig.entries[index][field] =
      field.includes("PricePer1M") ? normalizeNumber(target.value) : target.value;
  }

  async function loadPricing() {
    setStatus(t("loading"));
    const response = await fetch("/api/pricing");
    if (!response.ok) {
      throw new Error(t("loadFailed"));
    }
    pricingConfig = await response.json();
    renderRows();
    setStatus(t("loadSuccess", { count: pricingConfig.entries.length }), "is-success");
  }

  async function savePricing(config) {
    const response = await fetch("/api/pricing/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ config }),
    });
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || t("saveFailed"));
    }
    setStatus(payload.message || t("saveAndRebuild"), "is-success");
  }

  async function resetPricing() {
    const response = await fetch("/api/pricing/reset", { method: "POST" });
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || t("resetFailed"));
    }
    await loadPricing();
    setStatus(payload.message || t("resetTemplate"), "is-success");
  }

  async function importPricing(file) {
    const text = await file.text();
    const config = JSON.parse(text);
    const response = await fetch("/api/pricing/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ config }),
    });
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || t("importFailed"));
    }
    await loadPricing();
    setStatus(payload.message || t("importPricing"), "is-success");
  }

  function exportPricing() {
    window.location.href = "/api/pricing/export";
  }

  document.getElementById("pricingLangZh").addEventListener("click", function () {
    currentLang = "zh";
    localStorage.setItem("agentscope-lang", currentLang);
    applyStaticTexts();
    renderRows();
  });

  document.getElementById("pricingLangEn").addEventListener("click", function () {
    currentLang = "en";
    localStorage.setItem("agentscope-lang", currentLang);
    applyStaticTexts();
    renderRows();
  });

  document.getElementById("addEntryBtn").addEventListener("click", function () {
    pricingConfig.entries.push(createEmptyEntry());
    renderRows();
    setStatus(t("addRow"));
  });

  document.getElementById("savePricingBtn").addEventListener("click", async function () {
    try {
      setStatus(t("saving"));
      await savePricing(pricingConfig);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("saveFailed"), "is-error");
    }
  });

  document.getElementById("exportPricingBtn").addEventListener("click", exportPricing);

  document.getElementById("resetPricingBtn").addEventListener("click", async function () {
    try {
      setStatus(t("resetting"));
      await resetPricing();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("resetFailed"), "is-error");
    }
  });

  document.getElementById("importPricingInput").addEventListener("change", async function (event) {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      return;
    }
    try {
      setStatus(t("importing"));
      await importPricing(file);
      event.target.value = "";
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("importFailed"), "is-error");
    }
  });

  applyStaticTexts();
  renderProviderLinks();
  loadPricing().catch((error) => {
    setStatus(error instanceof Error ? error.message : t("loadFailed"), "is-error");
  });
})();
