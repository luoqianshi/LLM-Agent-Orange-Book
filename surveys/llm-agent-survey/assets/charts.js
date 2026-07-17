// assets/charts.js — LLM Agent Survey Report Charts
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart: Research Hotspot Timeline ---
  var chartTimeline = echarts.init(document.getElementById('chart-timeline'), null, { renderer: 'svg' });

  var categories = [
    { name: '定义与综述' },
    { name: '记忆机制' },
    { name: '规划推理' },
    { name: '评估基准' },
    { name: '多Agent协作' },
    { name: '工具学习' },
    { name: '具身/Web/代码' },
    { name: '安全与对齐' }
  ];

  // Data: [year (with jitter), categoryIndex, label, citeId]
  // citeId maps to the <li id="cite-N"> in the footer references
  var raw = [
    // 定义与综述
    [2022.00, 0, 'MRKL Systems', 27],
    [2023.00, 0, 'Wang et al. FCS', 1],
    [2023.22, 0, 'Xi et al. (86页)', 3],
    [2024.00, 0, 'Cheng et al.', 4],
    [2024.22, 0, 'He et al. CIKM', 43],
    [2025.00, 0, 'Luo et al.', 44],
    [2026.00, 0, 'Arunkumar POMDP', 6],
    [2026.22, 0, 'Zhang et al. CSUR', 45],

    // 记忆机制
    [2023.00, 1, 'Generative Agents', 9],
    [2023.22, 1, 'Reflexion', 8],
    [2024.00, 1, 'Hindsight Memory', 42],
    [2025.00, 1, 'Efficient Agents', 25],
    [2026.00, 1, 'Memory Survey', 7],

    // 规划推理
    [2023.00, 2, 'ReAct (ICLR)', 26],
    [2023.22, 2, 'ToT (NeurIPS)', 10],
    [2023.44, 2, 'PS Prompting', 41],
    [2024.00, 2, 'GoT (AAAI)', 11],
    [2024.22, 2, 'LATS (ICML)', 12],
    [2025.00, 2, 'RECAP (NeurIPS)', 13],

    // 评估基准
    [2023.00, 3, 'AgentBench', 37],
    [2023.22, 3, 'ToolEval', 35],
    [2024.00, 3, 'WebArena', 38],
    [2024.22, 3, 'GAIA (ACL)', 39],
    [2024.44, 3, 'SWE-bench', 22],
    [2024.66, 3, 'OSWorld', 40],
    [2024.88, 3, 'BrowserArena', 48],

    // 多Agent协作
    [2023.00, 4, 'CAMEL', 29],
    [2023.22, 4, 'Debate', 34],
    [2023.44, 4, 'AutoGen', 30],
    [2024.00, 4, 'MetaGPT (ICLR)', 31],
    [2024.22, 4, 'AgentVerse', 33],
    [2024.44, 4, 'ChatDev (ACL)', 32],
    [2025.00, 4, 'DOWN', 46],
    [2025.22, 4, 'EMNLP 共识-多样性', 14],

    // 工具学习
    [2022.00, 5, 'MRKL Systems', 27],
    [2023.00, 5, 'Toolformer', 28],
    [2023.22, 5, 'HuggingGPT', 24],
    [2023.44, 5, 'ToolLLM', 35],
    [2023.66, 5, 'LATM', 23],
    [2023.88, 5, 'AutoGPT', 36],
    [2025.00, 5, 'Efficient Survey', 25],

    // 具身/Web/代码
    [2023.00, 6, 'Voyager', 18],
    [2023.22, 6, 'Mind2Web', 21],
    [2024.00, 6, 'WebVoyager (ACL)', 20],
    [2024.22, 6, 'SWE-agent', 22],
    [2025.00, 6, 'Embodied Survey', 19],
    [2025.22, 6, 'Online-Mind2Web', 21],

    // 安全与对齐
    [2023.00, 7, 'Tool Learning Survey', 47],
    [2025.00, 7, 'IntentGuard', 17],
    [2025.22, 7, 'Reasoning Trap', 15],
    [2025.44, 7, 'Alignment Trade-off', 16],
  ];

  // Build palette: accent for even categories, accent2 for odd
  function catColor(catIdx) {
    return catIdx % 2 === 0 ? accent : accent2;
  }

  var seriesData = raw.map(function(d) {
    return {
      value: [d[0], d[1], d[2]],
      citeId: d[3],
      itemStyle: {
        color: catColor(d[1]),
        borderColor: '#fff',
        borderWidth: 1.5
      }
    };
  });

  chartTimeline.setOption({
    tooltip: {
      trigger: 'item',
      appendToBody: true,
      backgroundColor: 'rgba(250,250,249,0.96)',
      borderColor: rule,
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {
        color: ink,
        fontSize: 12
      },
      formatter: function(params) {
        var d = params.data;
        return '<strong style="font-size:13px">' + d.value[2] + '</strong>' +
               '<br/>年份: ' + Math.round(d.value[0]) +
               '<br/>方向: ' + categories[d.value[1]].name +
               '<br/><span style="color:' + accent + ';font-size:11px">点击查看参考文献</span>';
      }
    },
    grid: {
      top: 30,
      bottom: 30,
      left: 130,
      right: 20,
      containLabel: false
    },
    xAxis: {
      type: 'value',
      min: 2021.5,
      max: 2026.8,
      interval: 1,
      axisLabel: {
        formatter: function(v) { return Math.round(v).toString(); },
        color: muted,
        fontSize: 11
      },
      axisLine: { lineStyle: { color: rule } },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      data: categories.map(function(c) { return c.name; }),
      inverse: true,
      axisLabel: {
        color: ink,
        fontSize: 11
      },
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false },
      splitLine: { show: false }
    },
    series: [{
      type: 'scatter',
      symbolSize: 12,
      // Labels hidden by default — shown on hover via emphasis
      label: {
        show: false,
        formatter: function(params) {
          return params.data.value[2];
        },
        position: 'right',
        color: ink,
        fontSize: 11,
        fontFamily: 'WorkSans',
        fontWeight: 600,
        distance: 8,
        backgroundColor: 'rgba(250,250,249,0.92)',
        padding: [2, 6],
        borderRadius: 3,
        borderColor: rule,
        borderWidth: 1
      },
      emphasis: {
        // Show label and enlarge symbol on hover
        label: {
          show: true
        },
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0,0,0,0.2)'
        },
        scale: 1.6
      },
      // Cursor pointer for clickable feel
      cursor: 'pointer',
      data: seriesData,
      encode: {
        x: 0,
        y: 1
      }
    }]
  });

  // --- Click handler: navigate to citation in footer ---
  chartTimeline.on('click', function(params) {
    if (params.data && params.data.citeId) {
      var el = document.getElementById('cite-' + params.data.citeId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Flash highlight
        el.classList.add('cite-highlight');
        setTimeout(function() {
          el.classList.remove('cite-highlight');
        }, 2500);
      }
    }
  });

  // Mouse cursor: pointer on all points
  chartTimeline.on('mouseover', function() {
    document.body.style.cursor = 'pointer';
  });
  chartTimeline.on('mouseout', function() {
    document.body.style.cursor = 'default';
  });

  window.addEventListener('resize', function() { chartTimeline.resize(); });
})();
