(function () {
  const I18N = {
    zh: {
      heroEyebrow: "本地用量看板",
      heroCopy: "仅基于本机日志分析 Codex 和 Claude Code 的使用情况。",
      pricingNavLabel: "价格设置",
      pricingNavButton: "Model Pricing Settings",
      languageLabel: "语言",
      generatedLabel: "生成时间",
      costNoteLabel: "费用说明",
      estimatedOnly: "仅为估算值",
      costNoteSummary: "仅供本地估算参考",
      costNoteDetail:
        "基于本地日志中的 token 与本地价格配置进行估算，不代表 OpenAI、Anthropic 或其他平台的官方账单。未配置价格时费用显示为 N/A。",
      filtersTitle: "筛选条件",
      filtersDesc: "按 Agent、时间范围、项目和模型快速收敛视图",
      filtersCollapse: "收起筛选",
      filtersExpand: "展开筛选",
      filtersReset: "重置筛选",
      dailyChartTitle: "每日 Token 趋势",
      dailyChartDesc: "输入使用左轴，输出和推理使用右轴，便于观察小量级波动",
      dailyModeAbsolute: "绝对值",
      dailyModePercent: "占比",
      dailyModeLog: "对数",
      modelChartTitle: "模型分布",
      modelChartDesc: "总览下按模型展示占比，单模型下展示该模型的项目与 Provider 构成",
      projectTableTitle: "活跃项目",
      projectTableDesc: "两个 Provider 下最活跃的工作区",
      sessionTableTitle: "最近会话",
      sessionTableDesc: "按最新结束时间展示会话和估算用量",
      warningsTitle: "警告",
      warningsDesc: "宽松解析过程中的告警，例如无效 JSON 行",
      agentFilterTitle: "Agent 视图",
      agentFilterDesc: "先选择 Agent，再选择该 Agent 下的模型",
      agentFilterAll: "全部 Agent",
      rangeFilterTitle: "时间范围",
      rangeFilterDesc: "快速查看最近 7 天、30 天或全部数据",
      rangeFilterAll: "全部",
      rangeFilter30: "最近 30 天",
      rangeFilter7: "最近 7 天",
      projectFilterTitle: "项目视图",
      projectFilterDesc: "先收敛到某个项目，再看该项目下的模型与会话",
      projectFilterAll: "全部项目",
      filterSummaryTitle: "当前筛选",
      filterSummaryAgent: "Agent",
      filterSummaryRange: "时间",
      filterSummaryProject: "项目",
      filterSummaryModel: "模型",
      filterStatsBusy: "正在刷新筛选结果...",
      filterStatsReady: "当前范围内共有 {records} 条记录、{sessions} 个会话，刷新耗时 {ms}ms",
      modelFilterTitle: "模型视图",
      modelFilterDesc: "默认显示总览，也可以切换到当前 Agent 下的单个模型",
      modelFilterAll: "总览",
      statsTotalTokens: "总 Tokens",
      statsInputTokens: "输入 Tokens",
      statsCachedInput: "缓存输入",
      statsOutputTokens: "输出 Tokens",
      statsReasoningTokens: "推理 Tokens",
      statsEstimatedCost: "估算费用",
      statsCodexRecords: "Codex 记录数",
      statsClaudeRecords: "Claude 记录数",
      noData: "暂无数据",
      noWarnings: "没有警告，解析过程很安静。",
      warningProvider: "来源",
      chartInput: "输入",
      chartOutput: "输出",
      chartReasoning: "推理",
      unknown: "(未知)",
      tableProject: "项目",
      tableTokens: "Tokens",
      tableRequests: "请求数",
      tableEstimatedCost: "估算费用",
      tableProvider: "Provider",
      tableSession: "会话",
      tableEndTime: "结束时间",
      chartProjectShare: "项目贡献",
      chartProviderShare: "Provider 贡献",
      chartInputAxis: "输入 Tokens",
      chartSecondaryAxis: "输出 / 推理 Tokens",
      chartPercentAxis: "占输入百分比",
      chartOtherModels: "其他模型",
      agentCodex: "Codex",
      agentClaudeCode: "Claude Code",
      providerCodex: "Codex",
      providerClaudeCode: "Claude Code",
      sessionLabelUnknown: "未命名会话",
      sessionIdLabel: "会话ID",
      priceNotConfigured: "Price not configured",
      mixedCurrency: "Mixed currency",
      costUnavailable: "N/A",
    },
    en: {
      heroEyebrow: "Local Usage Dashboard",
      heroCopy: "Analyze Codex and Claude Code usage from local logs only.",
      pricingNavLabel: "Pricing",
      pricingNavButton: "Model Pricing Settings",
      languageLabel: "Language",
      generatedLabel: "Generated",
      costNoteLabel: "Cost Note",
      estimatedOnly: "Estimated only",
      costNoteSummary: "For local estimation only",
      costNoteDetail:
        "Calculated from local log tokens and your local pricing config. This is not an official invoice from OpenAI, Anthropic, or any other provider. Unconfigured pricing is shown as N/A.",
      filtersTitle: "Filters",
      filtersDesc: "Narrow the view quickly by agent, time range, project, and model",
      filtersCollapse: "Collapse Filters",
      filtersExpand: "Expand Filters",
      filtersReset: "Reset Filters",
      dailyChartTitle: "Daily Token Trend",
      dailyChartDesc:
        "Input uses the left axis; output and reasoning use the right axis for small-scale visibility",
      dailyModeAbsolute: "Absolute",
      dailyModePercent: "Percent",
      dailyModeLog: "Log",
      modelChartTitle: "Model Breakdown",
      modelChartDesc:
        "Overview shows model share; single-model view shows project and provider composition",
      projectTableTitle: "Top Projects",
      projectTableDesc: "Most active workspaces across both providers",
      sessionTableTitle: "Recent Sessions",
      sessionTableDesc: "Latest sessions with estimated usage totals",
      warningsTitle: "Warnings",
      warningsDesc: "Loose parser warnings such as invalid JSON lines",
      agentFilterTitle: "Agent View",
      agentFilterDesc: "Pick an agent first, then a model under that agent",
      agentFilterAll: "All Agents",
      rangeFilterTitle: "Time Range",
      rangeFilterDesc: "Quickly switch between the last 7 days, 30 days, or all data",
      rangeFilterAll: "All",
      rangeFilter30: "Last 30 Days",
      rangeFilter7: "Last 7 Days",
      projectFilterTitle: "Project View",
      projectFilterDesc: "Narrow to a project before reviewing its models and sessions",
      projectFilterAll: "All Projects",
      filterSummaryTitle: "Current Filters",
      filterSummaryAgent: "Agent",
      filterSummaryRange: "Range",
      filterSummaryProject: "Project",
      filterSummaryModel: "Model",
      filterStatsBusy: "Refreshing filtered results...",
      filterStatsReady: "{records} records and {sessions} sessions in the current view, refreshed in {ms}ms",
      modelFilterTitle: "Model View",
      modelFilterDesc: "Overview by default, or switch to a model under the current agent",
      modelFilterAll: "Overview",
      statsTotalTokens: "Total Tokens",
      statsInputTokens: "Input Tokens",
      statsCachedInput: "Cached Input",
      statsOutputTokens: "Output Tokens",
      statsReasoningTokens: "Reasoning Tokens",
      statsEstimatedCost: "Estimated Cost",
      statsCodexRecords: "Codex Records",
      statsClaudeRecords: "Claude Records",
      noData: "No data",
      noWarnings: "No warnings. Parser stayed quiet.",
      warningProvider: "Provider",
      chartInput: "Input",
      chartOutput: "Output",
      chartReasoning: "Reasoning",
      unknown: "(unknown)",
      tableProject: "Project",
      tableTokens: "Tokens",
      tableRequests: "Requests",
      tableEstimatedCost: "Estimated Cost",
      tableProvider: "Provider",
      tableSession: "Session",
      tableEndTime: "End Time",
      chartProjectShare: "Project Share",
      chartProviderShare: "Provider Share",
      chartInputAxis: "Input Tokens",
      chartSecondaryAxis: "Output / Reasoning Tokens",
      chartPercentAxis: "Percent of Input",
      chartOtherModels: "Other Models",
      agentCodex: "Codex",
      agentClaudeCode: "Claude Code",
      providerCodex: "Codex",
      providerClaudeCode: "Claude Code",
      sessionLabelUnknown: "Unnamed Session",
      sessionIdLabel: "Session ID",
      priceNotConfigured: "Price not configured",
      mixedCurrency: "Mixed currency",
      costUnavailable: "N/A",
    },
  };

  const dashboard = window.AI_USAGE_DASHBOARD || {
    generatedAt: null,
    summary: {},
    daily: [],
    models: [],
    projects: [],
    sessions: [],
    warnings: [],
  };
  let currentLang = localStorage.getItem("agentscope-lang") || "zh";
  let currentAgentFilter = "__all_agents__";
  let currentRangeFilter = "__all_range__";
  let currentProjectFilter = "__all_projects__";
  let currentModelFilter = "__all__";
  let currentDailyMode = "__absolute__";
  let filtersCollapsed = false;
  let dailyChart;
  let modelChart;
  let lastRenderMetrics = { records: 0, sessions: 0, ms: 0 };
  let renderJobId = 0;
  const filteredRecordsCache = new Map();
  const aggregatedViewCache = new Map();

  function t(key) {
    return I18N[currentLang][key] || key;
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("en-US").format(Number(value || 0));
  }

  function formatEstimatedCost(value, currency) {
    if (value == null || !currency) {
      return t("costUnavailable");
    }
    return `${currency} ${Number(value || 0).toFixed(4)}`;
  }

  function createCostState() {
    return {
      estimatedCost: 0,
      estimatedCostCurrency: null,
      hasMissingPrice: false,
      hasMixedCurrencies: false,
    };
  }

  function addRecordCost(target, record) {
    if (!record.priceConfigured || record.estimatedCost == null || !record.estimatedCostCurrency) {
      target.hasMissingPrice = true;
      target.estimatedCost = null;
      target.estimatedCostCurrency = null;
      return;
    }

    if (target.hasMissingPrice || target.hasMixedCurrencies) {
      return;
    }

    if (!target.estimatedCostCurrency) {
      target.estimatedCostCurrency = record.estimatedCostCurrency;
      target.estimatedCost = Number(record.estimatedCost || 0);
      return;
    }

    if (target.estimatedCostCurrency !== record.estimatedCostCurrency) {
      target.hasMixedCurrencies = true;
      target.estimatedCost = null;
      target.estimatedCostCurrency = null;
      return;
    }

    target.estimatedCost = Number((Number(target.estimatedCost || 0) + Number(record.estimatedCost || 0)).toFixed(6));
  }

  function finalizeCostState(target) {
    if (target.hasMissingPrice || target.hasMixedCurrencies) {
      return {
        estimatedCost: null,
        estimatedCostCurrency: null,
        hasMissingPrice: target.hasMissingPrice,
        hasMixedCurrencies: target.hasMixedCurrencies,
      };
    }

    return {
      estimatedCost: target.estimatedCost == null ? null : Number(Number(target.estimatedCost).toFixed(6)),
      estimatedCostCurrency: target.estimatedCostCurrency || null,
      hasMissingPrice: false,
      hasMixedCurrencies: false,
    };
  }

  function getPriceStatusMessage(unpricedModels, hasMixedCurrencies) {
    if (unpricedModels.length) {
      return `${t("priceNotConfigured")}: ${unpricedModels.join(", ")}`;
    }
    if (hasMixedCurrencies) {
      return t("mixedCurrency");
    }
    return "";
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatDateTime(value) {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }

  function stripMarkdownLinks(text) {
    return String(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
  }

  function getAgentLabel(provider) {
    if (provider === "codex") return t("agentCodex");
    if (provider === "claude-code") return t("agentClaudeCode");
    return provider || t("unknown");
  }

  function getProviderLabel(provider) {
    if (provider === "codex") return t("providerCodex");
    if (provider === "claude-code") return t("providerClaudeCode");
    return provider || t("unknown");
  }

  function getAllRecords() {
    return window.AI_USAGE_RAW || [];
  }

  function getFilterCacheKey() {
    return [currentAgentFilter, currentRangeFilter, currentProjectFilter, currentModelFilter].join("|");
  }

  function getAvailableAgents() {
    const providers = Array.from(
      new Set(
        getAllRecords()
          .map((record) => record.provider)
          .filter((provider) => typeof provider === "string" && provider.trim()),
      ),
    );

    return providers.sort((a, b) => getAgentLabel(a).localeCompare(getAgentLabel(b)));
  }

  function getLatestDate() {
    const dates = getAllRecords().map((record) => record.date).filter(Boolean).sort();
    return dates.length ? dates[dates.length - 1] : null;
  }

  function addDays(dateString, deltaDays) {
    const date = new Date(`${dateString}T00:00:00`);
    date.setDate(date.getDate() + deltaDays);
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function isRecordInCurrentRange(record) {
    if (currentRangeFilter === "__all_range__") {
      return true;
    }

    const latestDate = getLatestDate();
    if (!latestDate || !record.date) {
      return true;
    }

    const startDate =
      currentRangeFilter === "__last_7_days__"
        ? addDays(latestDate, -6)
        : currentRangeFilter === "__last_30_days__"
          ? addDays(latestDate, -29)
          : null;

    if (!startDate) {
      return true;
    }

    return record.date >= startDate && record.date <= latestDate;
  }

  function getRecordsForCurrentAgent() {
    return getAllRecords().filter((record) => {
      if (!isRecordInCurrentRange(record)) {
        return false;
      }
      if (currentAgentFilter !== "__all_agents__" && record.provider !== currentAgentFilter) {
        return false;
      }
      return true;
    });
  }

  function getRecordsForCurrentProjectScope() {
    return getRecordsForCurrentAgent().filter((record) => {
      if (currentProjectFilter !== "__all_projects__") {
        const projectKey = record.projectPath || record.projectName || t("unknown");
        return projectKey === currentProjectFilter;
      }
      return true;
    });
  }

  function getAvailableProjects() {
    const projects = Array.from(
      new Map(
        getRecordsForCurrentAgent().map((record) => {
          const value = record.projectPath || record.projectName || t("unknown");
          return [value, { value, label: record.projectName || value || t("unknown") }];
        }),
      ).values(),
    );

    return projects.sort((a, b) => a.label.localeCompare(b.label));
  }

  function getAvailableModels() {
    const models = Array.from(
      new Set(
        getRecordsForCurrentProjectScope()
          .map((record) => record.model)
          .filter((model) => typeof model === "string" && model.trim()),
      ),
    );

    return models.sort((a, b) => a.localeCompare(b));
  }

  function getFilteredRecords() {
    const cacheKey = getFilterCacheKey();
    if (filteredRecordsCache.has(cacheKey)) {
      return filteredRecordsCache.get(cacheKey);
    }

    let records = getAllRecords().filter((record) => isRecordInCurrentRange(record));
    if (currentAgentFilter !== "__all_agents__") {
      records = records.filter((record) => record.provider === currentAgentFilter);
    }
    if (currentProjectFilter !== "__all_projects__") {
      records = records.filter(
        (record) => (record.projectPath || record.projectName || t("unknown")) === currentProjectFilter,
      );
    }
    if (currentModelFilter !== "__all__") {
      records = records.filter((record) => record.model === currentModelFilter);
    }
    filteredRecordsCache.set(cacheKey, records);
    return records;
  }

  function aggregateRecords(records) {
    const cacheKey = getFilterCacheKey();
    if (aggregatedViewCache.has(cacheKey)) {
      return aggregatedViewCache.get(cacheKey);
    }

    const summary = {
      totalTokens: 0,
      totalInputTokens: 0,
      totalCachedInputTokens: 0,
      totalOutputTokens: 0,
      totalReasoningTokens: 0,
      ...createCostState(),
      providers: {
        codex: 0,
        "claude-code": 0,
      },
      unpricedModels: new Set(),
    };

    const dailyMap = new Map();
    const projectMap = new Map();
    const sessionMap = new Map();
    const modelMap = new Map();

    records.forEach((record) => {
      summary.totalTokens += Number(record.totalTokens || 0);
      summary.totalInputTokens += Number(record.inputTokens || 0);
      summary.totalCachedInputTokens += Number(record.cachedInputTokens || 0);
      summary.totalOutputTokens += Number(record.outputTokens || 0);
      summary.totalReasoningTokens += Number(record.reasoningTokens || 0);
      addRecordCost(summary, record);
      if (summary.providers[record.provider] != null) {
        summary.providers[record.provider] += 1;
      }
      if (!record.priceConfigured) {
        summary.unpricedModels.add(record.model || t("unknown"));
      }

      const daily = dailyMap.get(record.date) || {
        date: record.date,
        inputTokens: 0,
        cachedInputTokens: 0,
        outputTokens: 0,
        reasoningTokens: 0,
        totalTokens: 0,
        ...createCostState(),
        requests: 0,
      };
      daily.inputTokens += Number(record.inputTokens || 0);
      daily.cachedInputTokens += Number(record.cachedInputTokens || 0);
      daily.outputTokens += Number(record.outputTokens || 0);
      daily.reasoningTokens += Number(record.reasoningTokens || 0);
      daily.totalTokens += Number(record.totalTokens || 0);
      addRecordCost(daily, record);
      daily.requests += 1;
      dailyMap.set(record.date, daily);

      const projectKey = record.projectPath || record.projectName || t("unknown");
      const project = projectMap.get(projectKey) || {
        projectName: record.projectName || t("unknown"),
        projectPath: record.projectPath,
        totalTokens: 0,
        ...createCostState(),
        requests: 0,
      };
      project.totalTokens += Number(record.totalTokens || 0);
      addRecordCost(project, record);
      project.requests += 1;
      projectMap.set(projectKey, project);

      const sessionKey = `${record.provider}:${record.sessionId || t("unknown")}`;
      const session = sessionMap.get(sessionKey) || {
        provider: record.provider,
        sessionId: record.sessionId || t("unknown"),
        sessionPreview: record.sessionPreview,
        projectName: record.projectName || t("unknown"),
        model: record.model || t("unknown"),
        totalTokens: 0,
        endAt: record.timestamp,
        ...createCostState(),
      };
      session.totalTokens += Number(record.totalTokens || 0);
      session.endAt = session.endAt > record.timestamp ? session.endAt : record.timestamp;
      session.sessionPreview = session.sessionPreview || record.sessionPreview;
      session.model = session.model || record.model || t("unknown");
      session.projectName = session.projectName || record.projectName || t("unknown");
      addRecordCost(session, record);
      sessionMap.set(sessionKey, session);

      const modelKey = record.model || t("unknown");
      const modelItem = modelMap.get(modelKey) || {
        model: modelKey,
        totalTokens: 0,
        provider: {
          codex: 0,
          "claude-code": 0,
        },
        projects: new Map(),
      };
      modelItem.totalTokens += Number(record.totalTokens || 0);
      if (modelItem.provider[record.provider] != null) {
        modelItem.provider[record.provider] += Number(record.totalTokens || 0);
      }
      const modelProjectKey = record.projectName || t("unknown");
      modelItem.projects.set(
        modelProjectKey,
        (modelItem.projects.get(modelProjectKey) || 0) + Number(record.totalTokens || 0),
      );
      modelMap.set(modelKey, modelItem);
    });

    const result = {
      summary: {
        ...summary,
        ...finalizeCostState(summary),
        unpricedModels: Array.from(summary.unpricedModels).sort((a, b) => a.localeCompare(b)),
        totalRecords: records.length,
        totalSessions: sessionMap.size,
      },
      daily: Array.from(dailyMap.values())
        .map((item) => ({ ...item, ...finalizeCostState(item) }))
        .sort((a, b) => a.date.localeCompare(b.date)),
      projects: Array.from(projectMap.values())
        .map((item) => ({ ...item, ...finalizeCostState(item) }))
        .sort((a, b) => b.totalTokens - a.totalTokens),
      sessions: Array.from(sessionMap.values())
        .map((item) => ({ ...item, ...finalizeCostState(item) }))
        .sort((a, b) => b.endAt.localeCompare(a.endAt)),
      models: Array.from(modelMap.values()).sort((a, b) => b.totalTokens - a.totalTokens),
    };
    aggregatedViewCache.set(cacheKey, result);
    return result;
  }

  function renderStats(summary) {
    const stats = [
      { label: t("statsTotalTokens"), value: formatNumber(summary.totalTokens) },
      { label: t("statsInputTokens"), value: formatNumber(summary.totalInputTokens) },
      { label: t("statsCachedInput"), value: formatNumber(summary.totalCachedInputTokens) },
      { label: t("statsOutputTokens"), value: formatNumber(summary.totalOutputTokens) },
      { label: t("statsReasoningTokens"), value: formatNumber(summary.totalReasoningTokens) },
      {
        label: t("statsEstimatedCost"),
        value: formatEstimatedCost(summary.estimatedCost, summary.estimatedCostCurrency),
      },
      { label: t("statsCodexRecords"), value: formatNumber(summary.providers?.codex) },
      { label: t("statsClaudeRecords"), value: formatNumber(summary.providers?.["claude-code"]) },
    ];

    const html = stats
      .map(
        (item) => `
          <article class="stat-card">
            <span>${item.label}</span>
            <strong>${item.value}</strong>
          </article>
        `,
      )
      .join("");

    document.getElementById("statsGrid").innerHTML = html;
  }

  function renderTable(containerId, columns, rows) {
    const head = columns.map((column) => `<th>${column.label}</th>`).join("");
    const body = rows
      .map(
        (row) => `
          <tr>
            ${columns.map((column) => `<td>${column.render(row)}</td>`).join("")}
          </tr>
        `,
      )
      .join("");

    document.getElementById(containerId).innerHTML = `
      <table>
        <thead><tr>${head}</tr></thead>
        <tbody>${body || `<tr><td colspan="${columns.length}">${t("noData")}</td></tr>`}</tbody>
      </table>
    `;
  }

  function renderWarnings(warnings) {
    const container = document.getElementById("warningsList");
    if (!warnings.length) {
      container.innerHTML = `<div class="empty-state">${t("noWarnings")}</div>`;
      return;
    }

    container.innerHTML = warnings
      .slice(0, 50)
      .map(
        (warning) => `
          <article class="warning-item">
            <strong>${warning.provider}</strong>
            <span>${warning.message}</span>
            <code>${warning.sourceFile}${warning.line ? `:${warning.line}` : ""}</code>
          </article>
        `,
      )
      .join("");
  }

  function renderDailyModeBar() {
    const items = [
      { label: t("dailyModeAbsolute"), value: "__absolute__" },
      { label: t("dailyModePercent"), value: "__percent__" },
      { label: t("dailyModeLog"), value: "__log__" },
    ];

    document.getElementById("dailyModeBar").innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            class="mode-chip ${currentDailyMode === item.value ? "is-active" : ""}"
            data-daily-mode="${item.value}"
          >
            ${item.label}
          </button>
        `,
      )
      .join("");

    document.querySelectorAll("[data-daily-mode]").forEach((button) => {
      button.addEventListener("click", function () {
        currentDailyMode = this.getAttribute("data-daily-mode") || "__absolute__";
        scheduleRenderAll();
      });
    });
  }

  function renderDailyChart(data) {
    if (!dailyChart) {
      dailyChart = echarts.init(document.getElementById("dailyChart"));
    }

    const isPercent = currentDailyMode === "__percent__";
    const isLog = currentDailyMode === "__log__";
    const outputSeries = data.map((item) =>
      isPercent
        ? item.inputTokens
          ? Number((((item.outputTokens || 0) / item.inputTokens) * 100).toFixed(4))
          : 0
        : item.outputTokens,
    );
    const reasoningSeries = data.map((item) =>
      isPercent
        ? item.inputTokens
          ? Number((((item.reasoningTokens || 0) / item.inputTokens) * 100).toFixed(4))
          : 0
        : item.reasoningTokens,
    );
    const inputSeries = isPercent
      ? data.map(() => 100)
      : data.map((item) => item.inputTokens);

    dailyChart.setOption({
      tooltip: { trigger: "axis" },
      legend: { top: 0, textStyle: { color: "#d7e3ff" } },
      grid: { left: 56, right: 68, top: 56, bottom: 36 },
      xAxis: {
        type: "category",
        data: data.map((item) => item.date),
        axisLine: { lineStyle: { color: "#718198" } },
      },
      yAxis: [
        {
          type: isLog ? "log" : "value",
          name: isPercent ? t("chartPercentAxis") : t("chartInputAxis"),
          scale: true,
          logBase: isLog ? 10 : undefined,
          min: isLog ? 1 : undefined,
          axisLine: { lineStyle: { color: "#62d0ff" } },
          axisLabel: { color: "#9fb0c8" },
          splitLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
        },
        {
          type: isLog ? "log" : "value",
          name: isPercent ? t("chartPercentAxis") : t("chartSecondaryAxis"),
          scale: true,
          logBase: isLog ? 10 : undefined,
          min: isLog ? 0.0001 : undefined,
          axisLine: { lineStyle: { color: "#ffb65e" } },
          axisLabel: { color: "#9fb0c8" },
          splitLine: { show: false },
        },
      ],
      series: [
        {
          name: t("chartInput"),
          type: "line",
          smooth: true,
          yAxisIndex: 0,
          data: isLog ? inputSeries.map((value) => Math.max(Number(value || 0), 1)) : inputSeries,
          lineStyle: { width: 3, color: "#62d0ff" },
          areaStyle: { color: "rgba(98,208,255,0.16)" },
        },
        {
          name: t("chartOutput"),
          type: "line",
          smooth: true,
          yAxisIndex: 1,
          data: isLog
            ? outputSeries.map((value) => Math.max(Number(value || 0), 0.0001))
            : outputSeries,
          lineStyle: { width: 3, color: "#ffb65e" },
          areaStyle: { color: "rgba(255,182,94,0.16)" },
        },
        {
          name: t("chartReasoning"),
          type: "line",
          smooth: true,
          yAxisIndex: 1,
          data: isLog
            ? reasoningSeries.map((value) => Math.max(Number(value || 0), 0.0001))
            : reasoningSeries,
          lineStyle: { width: 3, color: "#7ef0c1" },
          areaStyle: { color: "rgba(126,240,193,0.16)" },
        },
      ],
    });
  }

  function renderModelChart(models) {
    if (!modelChart) {
      modelChart = echarts.init(document.getElementById("modelChart"));
    }

    if (currentModelFilter === "__all__") {
      const top = models.slice(0, 7);
      const otherTotal = models.slice(7).reduce((sum, item) => sum + Number(item.totalTokens || 0), 0);
      const pieData = top
        .map((item) => ({ name: item.model, value: item.totalTokens }))
        .concat(otherTotal > 0 ? [{ name: t("chartOtherModels"), value: otherTotal }] : []);

      modelChart.setOption({
        tooltip: { trigger: "item" },
        legend: {
          orient: "vertical",
          right: 8,
          top: "middle",
          textStyle: { color: "#d7e3ff" },
        },
        series: [
          {
            name: t("modelChartTitle"),
            type: "pie",
            radius: ["42%", "72%"],
            center: ["34%", "54%"],
            minAngle: 3,
            avoidLabelOverlap: true,
            itemStyle: {
              borderColor: "#081120",
              borderWidth: 2,
            },
            label: {
              color: "#d7e3ff",
              formatter: "{b}\n{d}%",
            },
            labelLine: {
              lineStyle: { color: "rgba(255,255,255,0.35)" },
            },
            data: pieData,
          },
          {
            type: "pie",
            radius: ["0%", "28%"],
            center: ["34%", "54%"],
            silent: true,
            label: {
              show: true,
              position: "center",
              color: "#ebf3ff",
              fontSize: 14,
              fontWeight: "bold",
              formatter: `${t("modelChartTitle")}\n${pieData.length}`,
            },
            data: [{ value: 1, itemStyle: { color: "rgba(255,255,255,0.06)" } }],
          },
        ],
      });
      return;
    }

    const target = models.find((item) => item.model === currentModelFilter);
    const projectEntries = target
      ? Array.from(target.projects.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
      : [];

    modelChart.setOption({
      tooltip: { trigger: "item" },
      legend: {
        top: 0,
        textStyle: { color: "#d7e3ff" },
      },
      series: [
        {
          name: t("chartProjectShare"),
          type: "pie",
          radius: ["42%", "68%"],
          center: ["35%", "55%"],
          label: { color: "#d7e3ff" },
          data: projectEntries.map(([name, value]) => ({ name, value })),
        },
        {
          name: t("chartProviderShare"),
          type: "pie",
          radius: ["22%", "34%"],
          center: ["76%", "55%"],
          label: { color: "#d7e3ff" },
          data: target
            ? [
                { name: getProviderLabel("codex"), value: target.provider.codex || 0 },
                {
                  name: getProviderLabel("claude-code"),
                  value: target.provider["claude-code"] || 0,
                },
              ]
            : [],
        },
      ],
    });
  }

  function renderAgentFilterBar() {
    const agents = getAvailableAgents();
    const items = [
      { label: t("agentFilterAll"), value: "__all_agents__" },
      ...agents.map((agent) => ({ label: getAgentLabel(agent), value: agent })),
    ];

    document.getElementById("agentFilterBar").innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            class="filter-chip ${currentAgentFilter === item.value ? "is-active" : ""}"
            data-agent-filter="${item.value}"
          >
            ${item.label}
          </button>
        `,
      )
      .join("");

    document.querySelectorAll("[data-agent-filter]").forEach((button) => {
      button.addEventListener("click", function () {
        currentAgentFilter = this.getAttribute("data-agent-filter") || "__all_agents__";
        currentProjectFilter = "__all_projects__";
        currentModelFilter = "__all__";
        scheduleRenderAll();
      });
    });
  }

  function renderRangeFilterBar() {
    const items = [
      { label: t("rangeFilterAll"), value: "__all_range__" },
      { label: t("rangeFilter30"), value: "__last_30_days__" },
      { label: t("rangeFilter7"), value: "__last_7_days__" },
    ];

    document.getElementById("rangeFilterBar").innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            class="filter-chip ${currentRangeFilter === item.value ? "is-active" : ""}"
            data-range-filter="${item.value}"
          >
            ${item.label}
          </button>
        `,
      )
      .join("");

    document.querySelectorAll("[data-range-filter]").forEach((button) => {
      button.addEventListener("click", function () {
        currentRangeFilter = this.getAttribute("data-range-filter") || "__all_range__";
        currentProjectFilter = "__all_projects__";
        currentModelFilter = "__all__";
        scheduleRenderAll();
      });
    });
  }

  function renderProjectFilterBar() {
    const items = [
      { label: t("projectFilterAll"), value: "__all_projects__" },
      ...getAvailableProjects(),
    ];

    document.getElementById("projectFilterBar").innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            class="filter-chip ${currentProjectFilter === item.value ? "is-active" : ""}"
            data-project-filter="${item.value}"
          >
            ${item.label}
          </button>
        `,
      )
      .join("");

    document.querySelectorAll("[data-project-filter]").forEach((button) => {
      button.addEventListener("click", function () {
        currentProjectFilter = this.getAttribute("data-project-filter") || "__all_projects__";
        currentModelFilter = "__all__";
        scheduleRenderAll();
      });
    });
  }

  function getCurrentRangeLabel() {
    if (currentRangeFilter === "__last_7_days__") return t("rangeFilter7");
    if (currentRangeFilter === "__last_30_days__") return t("rangeFilter30");
    return t("rangeFilterAll");
  }

  function getCurrentProjectLabel() {
    if (currentProjectFilter === "__all_projects__") return t("projectFilterAll");
    const match = getAvailableProjects().find((item) => item.value === currentProjectFilter);
    return match?.label || currentProjectFilter || t("projectFilterAll");
  }

  function getCurrentModelLabel() {
    return currentModelFilter === "__all__" ? t("modelFilterAll") : currentModelFilter;
  }

  function renderFilterSummary() {
    const items = [
      `${t("filterSummaryAgent")}: ${currentAgentFilter === "__all_agents__" ? t("agentFilterAll") : getAgentLabel(currentAgentFilter)}`,
      `${t("filterSummaryRange")}: ${getCurrentRangeLabel()}`,
      `${t("filterSummaryProject")}: ${getCurrentProjectLabel()}`,
      `${t("filterSummaryModel")}: ${getCurrentModelLabel()}`,
    ];

    document.getElementById("filterSummary").innerHTML = `
      <span class="summary-title">${t("filterSummaryTitle")}</span>
      ${items.map((item) => `<span class="summary-chip">${item}</span>`).join("")}
    `;
  }

  function renderFilterStatsHint(metrics) {
    document.getElementById("filterStatsHint").textContent = t("filterStatsReady", metrics);
  }

  function renderFilterPanelState() {
    const filterGrid = document.getElementById("filterGrid");
    const toggleButton = document.getElementById("toggleFiltersBtn");
    filterGrid.classList.toggle("is-collapsed", filtersCollapsed);
    toggleButton.textContent = filtersCollapsed ? t("filtersExpand") : t("filtersCollapse");
  }

  function resetFilters() {
    currentAgentFilter = "__all_agents__";
    currentRangeFilter = "__all_range__";
    currentProjectFilter = "__all_projects__";
    currentModelFilter = "__all__";
    currentDailyMode = "__absolute__";
  }

  function renderModelFilterBar() {
    const models = getAvailableModels();
    const items = [
      { label: t("modelFilterAll"), value: "__all__" },
      ...models.map((model) => ({ label: model, value: model })),
    ];

    document.getElementById("modelFilterBar").innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            class="filter-chip ${currentModelFilter === item.value ? "is-active" : ""}"
            data-model-filter="${item.value}"
          >
            ${item.label}
          </button>
        `,
      )
      .join("");

    document.querySelectorAll("[data-model-filter]").forEach((button) => {
      button.addEventListener("click", function () {
        currentModelFilter = this.getAttribute("data-model-filter") || "__all__";
        scheduleRenderAll();
      });
    });
  }

  function applyStaticTexts() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) {
        node.textContent = t(key);
      }
    });
  }

  function shortSessionId(sessionId) {
    if (!sessionId || sessionId === t("unknown")) {
      return t("unknown");
    }
    const text = String(sessionId);
    return text.length > 12 ? `${text.slice(0, 8)}...${text.slice(-4)}` : text;
  }

  function renderSessionLabel(row) {
    const provider = getProviderLabel(row.provider);
    const model = row.model || t("unknown");
    const project = row.projectName || t("unknown");
    const preview = stripMarkdownLinks(row.sessionPreview || t("sessionLabelUnknown"));
    const title = preview;
    const meta = `${provider} · ${model} · ${project}`;
    const sessionId = `${t("sessionIdLabel")}: ${shortSessionId(row.sessionId)}`;

    return `
      <div class="session-label">
        <div class="session-title" title="${preview.replace(/"/g, "&quot;")}">${title}</div>
        <div class="session-meta">${meta}</div>
        <div class="session-id">${sessionId}</div>
      </div>
    `;
  }

  function renderAll() {
    const startedAt = performance.now();
    const filtered = getFilteredRecords();
    const view = aggregateRecords(filtered);

    applyStaticTexts();
    document.getElementById("generatedAt").textContent = formatDateTime(dashboard.generatedAt);
    document.getElementById("costNote").textContent = t("costNoteSummary");
    document.getElementById("costNoteDetail").textContent = t("costNoteDetail");
    document.getElementById("priceStatusNote").textContent = getPriceStatusMessage(
      view.summary.unpricedModels || [],
      view.summary.hasMixedCurrencies,
    );
    renderAgentFilterBar();
    renderRangeFilterBar();
    renderProjectFilterBar();
    renderModelFilterBar();
    renderFilterSummary();
    renderFilterPanelState();
    renderDailyModeBar();

    renderStats(view.summary || {});
    renderDailyChart(view.daily || []);
    renderModelChart(view.models || []);
    renderWarnings(dashboard.warnings || []);

    renderTable(
      "projectTable",
      [
        { label: t("tableProject"), render: (row) => row.projectName || t("unknown") },
        { label: t("tableTokens"), render: (row) => formatNumber(row.totalTokens) },
        { label: t("tableRequests"), render: (row) => formatNumber(row.requests) },
        {
          label: t("tableEstimatedCost"),
          render: (row) =>
            row.estimatedCost == null
              ? `<span class="na">${t("costUnavailable")}</span>`
              : formatEstimatedCost(row.estimatedCost, row.estimatedCostCurrency),
        },
      ],
      (view.projects || []).slice(0, 12),
    );

    renderTable(
      "sessionTable",
      [
        { label: t("tableProvider"), render: (row) => getProviderLabel(row.provider) },
        { label: t("tableSession"), render: (row) => renderSessionLabel(row) },
        { label: t("tableProject"), render: (row) => row.projectName || t("unknown") },
        { label: t("tableTokens"), render: (row) => formatNumber(row.totalTokens) },
        { label: t("tableEndTime"), render: (row) => formatDateTime(row.endAt) },
      ],
      (view.sessions || []).slice(0, 12),
    );

    document.getElementById("langZh").classList.toggle("is-active", currentLang === "zh");
    document.getElementById("langEn").classList.toggle("is-active", currentLang === "en");
    lastRenderMetrics = {
      records: view.summary.totalRecords || filtered.length,
      sessions: view.summary.totalSessions || (view.sessions || []).length,
      ms: Math.max(1, Math.round(performance.now() - startedAt)),
    };
    renderFilterStatsHint(lastRenderMetrics);
  }

  function scheduleRenderAll() {
    renderJobId += 1;
    const currentJob = renderJobId;
    document.body.classList.add("is-busy");
    document.getElementById("filterStatsHint").textContent = t("filterStatsBusy");

    window.setTimeout(() => {
      if (currentJob !== renderJobId) {
        return;
      }

      renderAll();
      document.body.classList.remove("is-busy");
    }, 0);
  }

  document.getElementById("langZh").addEventListener("click", function () {
    currentLang = "zh";
    localStorage.setItem("agentscope-lang", currentLang);
    scheduleRenderAll();
  });

  document.getElementById("langEn").addEventListener("click", function () {
    currentLang = "en";
    localStorage.setItem("agentscope-lang", currentLang);
    scheduleRenderAll();
  });

  document.getElementById("toggleFiltersBtn").addEventListener("click", function () {
    filtersCollapsed = !filtersCollapsed;
    renderFilterPanelState();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", function () {
    resetFilters();
    scheduleRenderAll();
  });

  window.addEventListener("resize", function () {
    if (dailyChart) dailyChart.resize();
    if (modelChart) modelChart.resize();
  });

  scheduleRenderAll();
})();
