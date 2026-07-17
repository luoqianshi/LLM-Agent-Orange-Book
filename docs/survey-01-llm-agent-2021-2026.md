---
title: "基于大语言模型的智能体：定义、框架与研究前沿综述"
author: "LLM-Agent-Orange-Book"
date: "2026-07-17"
tags: [LLM, Agent, Survey, 综述]
venue: CCF A/B类会议与期刊
period: 2021-2026
---

# 基于大语言模型的智能体：定义、框架与研究前沿综述

> **Research Survey · 2021–2026**
>
> 系统检索CCF顶刊顶会文献，梳理LLM Agent的概念定义、架构框架、核心研究问题与前沿方向，面向学位论文开题/综述需求
>
> 检索范围: 2021–2026 | 来源: CCF A/B类会议与期刊 | 更新: 2026年7月

## 目录

1. [引言与背景](#1-引言与背景)
2. [综述论文概览](#2-综述论文概览)
3. [LLM Agent的定义与形式化](#3-llm-agent的定义与形式化)
4. [核心组成模块](#4-核心组成模块)
5. [实现框架与架构](#5-实现框架与架构)
6. [关键研究问题](#6-关键研究问题)
7. [前沿与新兴方向](#7-前沿与新兴方向)
8. [研究趋势与展望](#8-研究趋势与展望)

---

## 1. 引言与背景

大语言模型（LLM）的快速发展催生了"基于大语言模型的智能体"（LLM-based Agent）这一新兴研究范式。与传统的基于强化学习或符号推理的Agent不同，LLM Agent以预训练大语言模型作为核心推理引擎，通过配备记忆、规划、工具调用等关键能力模块，使其能够**自主感知环境、制定决策、调用工具并执行复杂任务**。

这一研究方向的兴起可追溯至2022-2023年，以ChatGPT（2022年11月）的发布为关键转折点。自那以后，LLM Agent迅速成为人工智能领域最活跃的研究方向之一，涌现出大量代表性工作（如ReAct、Generative Agents、AutoGPT等）和多篇重要综述论文。

本报告系统检索了2021-2026年间CCF推荐的A类和B类会议与期刊中发表的相关文献，从四个核心维度进行梳理：**定义与形式化**、**实现框架与架构**、**关键研究问题**和**前沿与新兴方向**，旨在为学位论文开题提供结构化的文献基础。

---

## 2. 综述论文概览

截至2026年7月，已有多篇重要的LLM Agent综述论文发表。其中正式发表在CCF A/B类venue上的综述相对有限，大量高影响力综述仍以arXiv预印本形式存在并被广泛引用。以下表格汇总了主要的综述论文：

| 简称 | 标题 | 作者 | Venue | 核心框架 |
|------|------|------|-------|----------|
| Wang et al. | A Survey on Large Language Model based Autonomous Agents | Wang et al. (中国人民大学) | FCS 2024 (CCF-B) | 四模块框架：Profiling-Memory-Planning-Action |
| Zhang et al. | Generalizability of Large Language Model-Based Agents | Zhang et al. (Duke University) | ACM CSUR 2026 (CCF-A) | 聚焦泛化性的全面分析 |
| He et al. | Frontiers of Large Language Model-Based Agentic Systems | He et al. (Microsoft) | CIKM 2024 (CCF-B) | 五组件：Profiling-Perception-Memory-Planning-Action |
| Chowa et al. | From Language to Action: A Review of LLMs as Autonomous Agents | Chowa et al. | AI Review 2026 | 三重能力：Reason-Act-Interact |
| Cheng et al. | Exploring LLM-based Intelligent Agents | Cheng et al. (港中深/腾讯) | arXiv 2024 | 五组件：Planning-Memory-Rethinking-Environments-Action |
| Xi et al. | The Rise and Potential of LLM-Based Agents | Xi et al. (复旦大学) | arXiv 2023 | 三组件：Brain-Perception-Action |
| Luo et al. | Large Language Model Agent: A Survey on Methodology | Luo et al. (北京大学) | arXiv 2025 | 以方法论为中心的分类法 |
| Guo et al. | LLM-based Multi-Agents: Progress and Challenges | Guo et al. (圣母大学) | arXiv 2024 | 多Agent专项综述 |
| Arunkumar et al. | Agentic AI: Architectures, Taxonomies, and Evaluation | Arunkumar et al. | arXiv 2026 | POMDP形式化定义 + 六维分类法 |
| Efficient Agents | Toward Efficient Agents: Memory, Tool Learning, Planning | 多作者团队 | arXiv 2025 | 效率导向三组件分析 |

> **关键观察**
>
> 2023年为LLM Agent综述的爆发元年（Wang et al.、Xi et al.等奠基工作），2024-2025年向多Agent、效率、特定领域方向分化，2026年出现更精细的形式化定义（如POMDP建模）和泛化性研究。

---

## 3. LLM Agent的定义与形式化

### 3.1 经典Agent定义的回溯

几乎所有LLM Agent综述都回溯到两个经典定义作为概念起点：

- **Russell & Norvig (2003)**, *"AI: A Modern Approach"*：将智能体定义为"从环境中接收感知并执行动作的系统"[1]。
- **Franklin & Graesser (1997)**：将自主智能体定义为"处于环境之中且作为环境一部分的系统，能够感知环境并对其施加影响，随时间推移追求自身目标，并通过行动改变未来感知到的环境状态"[2]。

### 3.2 LLM Agent的主要操作性定义

各综述论文对LLM Agent给出了不同但互补的操作性定义：

#### (A) Wang et al. 的操作定义

将LLM-based autonomous agent描述为**以LLM为中心控制器**，通过配备记忆、规划等关键人类能力来使其类人地完成各类任务的系统。该文构建了一个类比：**设计Agent架构等同于确定网络结构，Agent能力获取等同于学习网络参数**[1]。

#### (B) Xi et al. 的三组件框架定义

将LLM Agent定义为由三个核心组件构成的系统[3]：

- **Brain（大脑）**：LLM本身，作为知识存储和推理引擎
- **Perception（感知）**：将多模态环境信息转化为LLM可理解的表示
- **Action（行动）**：将LLM的决策转化为对环境的具体操作

核心论点：**LLM作为AGI的"火花"（spark）**，提供通用起点来设计适应多样场景的AI Agent。

#### (C) Cheng et al. 的特性定义

将Agent定义为具备四大特征的系统[4]：**自主性（Autonomy）**——独立感知、决策、行动；**感知（Perception）**——收集环境信息；**决策（Decision-making）**——基于感知选择行动；**行动（Action）**——执行改变环境的操作。

#### (D) Chowa et al. 的三重能力定义

将Agentic LLM定义为具备三种核心能力的LLM[5]：**Reason（推理）**、**Act（行动）**、**Interact（交互）**。

### 3.3 POMDP形式化定义（最严格）

Arunkumar et al. (2026) 提供了目前**最完整的形式化建模**，将LLM Agent定义为基于**POMDP的智能体控制循环**[6]。该定义包含四个核心函数：

**感知函数（Perception）**

$$o_t = \Phi(e_t,\, a_{t-1},\, m_{t-1})$$

> 将环境状态 $e_t$、上一步行动 $a_{t-1}$、当前记忆 $m_{t-1}$ 映射为观测 $o_t$

**记忆更新（Memory Update）**

$$m_t = \mu(m_{t-1},\, o_t,\, a_{t-1},\, r_{t-1})$$

> 基于新观测 $o_t$、上一步行动 $a_{t-1}$ 和反馈奖励 $r_{t-1}$ 更新记忆

**认知规划（Cognitive Planning）**

$$p_t = \Psi(o_t,\, m_t,\, g)$$

> 给定目标 $g$、当前观测 $o_t$ 和记忆 $m_t$，生成或调整计划 $p_t$

**行动策略（Action Policy）**

$$a_t = \pi(o_t,\, m_t,\, p_t;\, \theta_{\text{LLM}})$$

> 在LLM参数 $\theta_{\text{LLM}}$ 条件下，基于观测、记忆和计划选择行动 $a_t$

在每个时间步 $t$，Agent依次执行 $\Phi \to \mu \to \Psi \to \pi$，形成完整的闭环控制循环。

> **模块定义共识**
>
> 尽管不同综述的命名方式不同（三/四/五/六模块），核心模块高度一致，均围绕**Perception（感知）- Memory（记忆）- Planning/Reasoning（规划/推理）- Action（行动）**四大核心能力展开，附加模块包括Profiling（画像）、Reflection/Rethinking（反思）、Tool Use（工具使用）和Collaboration（协作）。

---

## 4. 核心组成模块

本章详细梳理各综述论文对Agent核心组成模块的定义。

<!-- 图1位置: LLM Agent核心架构关系图（综合各综述框架），展示 Perception、Memory、Planning、Action、Reflection、Tool Use、Profiling 七大模块之间的关系。Environment 作为输入指向 Perception，Perception 指向 Memory，Memory 指向 Planning，Planning 指向 Action，Action 反馈至 Environment，Action 同时通过 Feedback 指向 Reflection，Reflection 指向 Memory，Planning 指向 Tool Use，Tool Use 指向 Action，Profiling 指向 Planning 和 Perception。 -->

### 4.1 感知模块（Perception）

感知模块负责将**多模态环境信息**转化为LLM可理解的表示。Xi et al. 将其定义为Agent的"感官系统"，支持文本、图像、音频、传感器数据等多种输入形式的处理[3]。Arunkumar et al. 进一步区分了**数字场景感知**（DOM解析、截图理解）和**具身场景感知**（传感器输入）[6]。

### 4.2 记忆模块（Memory）

记忆模块是Agent实现持续性自主行为的关键。各综述从多个维度对其进行了分类：

- **按持续时间**：短期记忆（上下文窗口内信息）和长期记忆（外部向量存储/知识图谱）[1]。
- **按结构**：统一记忆（仅模拟短期记忆，通过in-context learning实现）和双重记忆（短期+长期，通过检索桥接）[1]。
- **按格式**：自然语言格式（对话日志/叙事流）与结构化格式（知识图谱/数据库/嵌入式向量）[1]。
- **按操作**：Read（读取）、Write（写入）、Reflect（反思/综合）[1]。

最新的记忆综述（2026）将记忆机制从简单存储到经验学习进行分类，包括**错误修正**（如Reflexion）、**经验泛化**和**知识抽象**等子机制[7]。

### 4.3 规划模块（Planning）

规划模块是Agent实现复杂任务求解的核心。Wang et al. 将规划方法分为四类[1]：

- **无规划（Act-only）**：直接由LLM生成行动
- **任务分解**：将复杂任务分解为子任务序列
- **Plan-and-Execute**：先制定完整计划再逐步执行
- **Reflection/ReAct**：推理与行动交替进行，带反思修正

Cheng et al. 进一步细化为三类方法[4]：(1) In-Context Learning方法（CoT, ToT, GoT）；(2) 外部规划器方法；(3) 多阶段方法（先规划后执行）。Arunkumar et al. 则区分了**静态规划**（预先分解任务）和**动态规划**（带反馈的逐步调整）[6]。

### 4.4 行动模块（Action）

行动模块负责将Agent的决策转化为具体的环境操作。Arunkumar et al. 将行动范围从结构化扩展到非结构化[6]：**JSON函数调用 → 代码即行动（code-as-action）→ 原生计算机使用（native computer use）**。Cheng et al. 将工具使用细分为[4]：**工具使用（Tool Employment）**、**工具规划（Tool Planning）**、**工具创建（Tool Creation）**三个层次。

### 4.5 画像模块（Profiling）

画像模块定义Agent的角色身份，包括**基本信息**（年龄、性别、职业）、**心理信息**（人格特质）和**社会信息**（关系网络），可通过手工设计、LLM生成或数据集对齐三种方式生成[1]。

### 4.6 反思模块（Reflection/Rethinking）

Cheng et al. 将反思定义为Agent对自身行为和结果的修正过程，方法包括[4]：(1) ICL方法（内部反思prompt）；(2) 监督学习方法；(3) 强化学习方法；(4) 模块协调方法。反思机制是Agent实现"语言强化学习"（如Reflexion）的关键[8]。

---

## 5. 实现框架与架构

### 5.1 单智能体框架

| 框架 | 作者/机构 | Venue/年份 | 核心创新 |
|------|-----------|------------|----------|
| **ReAct** | Yao et al. (Google) | ICLR 2023 (Oral) | 思考-行动-观察交替循环；ALFWorld超越RL方法34% |
| **MRKL Systems** | Karpas et al. (AI21 Labs) | arXiv 2022 | LLM路由器+专家模块的神经符号混合架构 |
| **Toolformer** | Schick et al. (Meta AI) | NeurIPS 2023 | 自监督学习API调用插入 |
| **HuggingGPT** | Shen et al. (浙大/Microsoft) | NeurIPS 2023 | LLM调度HuggingFace社区数千AI模型 |
| **Generative Agents** | Park et al. (Stanford) | UIST 2023 | 记忆流+反思+规划的持久人格架构；涌现社会行为 |
| **Reflexion** | Shinn et al. (Princeton) | NeurIPS 2023 | 语言强化学习（更新语言而非权重）；HumanEval达91% |
| **Voyager** | Wang et al. (NVIDIA等) | TMLR 2024 | 自动课程+技能库+迭代提示的具身终身学习 |
| **AutoGPT** | Richards (开源) | 开源 2023 | 全自主任务分解与执行循环；学术评估arXiv:2306.02224 |

### 5.2 多智能体框架

| 框架 | 作者/机构 | Venue/年份 | 核心创新 |
|------|-----------|------------|----------|
| **CAMEL** | Li et al. (KAUST) | NeurIPS 2023 | 首创角色扮演式自主协作；Inception Prompting范式 |
| **AutoGen** | Wu et al. (Microsoft) | ICLR 2024 Workshop | 可编程多Agent对话框架；支持GroupChat和Human-in-the-loop |
| **MetaGPT** | Hong et al. (DeepWisdom等) | ICLR 2024 | SOP驱动的多角色软件开发流水线；减少级联幻觉 |
| **ChatDev** | Qian et al. (清华大学) | ACL 2024 Findings | 虚拟公司"聊编程"（Communicate-to-Code）范式 |
| **AgentVerse** | Chen et al. (清华大学) | ICLR 2024 | 动态协作调整；探索emergent社会行为 |
| **Multi-Agent Debate** | Du et al. (MIT) | arXiv 2023 | 多LLM辩论提升事实准确性和推理质量 |

### 5.3 工具增强框架

| 框架 | 作者/机构 | Venue/年份 | 核心创新 |
|------|-----------|------------|----------|
| **ToolLLM** | Qin et al. (清华大学等) | arXiv 2023 | 使LLM掌握16000+真实API；ToolBench评估基准；ToolLLaMA模型 |
| **LATM** | Cai et al. | arXiv 2023 | LLM自创可复用工具，轻量模型使用；大幅降低成本 |
| **Tool Learning Survey** | Qin et al. (清华大学) | arXiv 2023 | 工具学习系统调研；18种代表性工具实验 |

<!-- 图2位置: LLM Agent代表性框架发展时间线（2022-2024）。时间线如下：2022年 MRKL Systems；2023年Q1 ReAct (ICLR Oral)、Reflexion (NeurIPS)、CAMEL (NeurIPS)、Generative Agents (UIST)、Toolformer (NeurIPS)、HuggingGPT (NeurIPS)、Multi-Agent Debate、AutoGPT (开源)、Voyager；2024年 MetaGPT (ICLR)、AgentVerse (ICLR)、AutoGen (ICLR Workshop)、ChatDev (ACL Findings)、SWE-agent (NeurIPS)、WebVoyager (ACL)。 -->

---

## 6. 关键研究问题

### 6.1 记忆机制

**核心问题**：如何设计可扩展的记忆架构以支持长期自主交互？如何从原始经验中抽象出可复用的知识？如何平衡检索效率与信息完整性？

代表性工作包括**Generative Agents**（记忆流+三阶段反思架构[9]）、**Reflexion**（语言强化学习框架[8]）以及2026年最新综述对记忆从"被动存储"到"主动反思与经验抽象"演化的系统梳理[7]。核心趋势是从简单上下文窗口发展到结构化记忆网络。

| 论文 | Venue/年份 | 核心贡献 |
|------|------------|----------|
| Generative Agents | UIST 2023 | 自然语言记忆流 + 观察-规划-反思三阶段架构；涌现社会行为 |
| Reflexion | NeurIPS 2023 | 语言强化学习；情景记忆缓冲区；HumanEval 91% pass@1 |
| Hindsight Memory | arXiv 2024 | 四类逻辑记忆网络；支持保留、回忆、反思三种操作 |
| From Storage to Experience | arXiv 2026 | 记忆演化综述：错误修正→经验泛化→知识抽象 |

### 6.2 规划与推理

**核心问题**：如何平衡规划的深度与广度？如何在长horizon任务中维持计划一致性？树/图搜索的计算开销如何有效控制？

该方向呈现从浅层推理到深度搜索的清晰演进路径：

- **线性推理**：Chain-of-Thought（CoT）——单链推理轨迹
- **树搜索**：Tree of Thoughts（ToT, NeurIPS 2023）——Game of 24从4%提升至74%[10]
- **图搜索**：Graph of Thoughts（GoT, AAAI 2024）——任意有向图，质量提升62%[11]
- **MCTS统一**：LATS（ICML 2024）——首个将MCTS与LLM统一推理/行动/规划的通用框架[12]
- **递归规划**：RECAP（NeurIPS 2025）——递归上下文感知推理规划[13]

### 6.3 评估基准（Benchmarks）

**核心问题**：如何设计既真实又可控的评估环境？静态评估与动态评估的优劣权衡？如何避免Agent在基准上的过拟合？

评估基准正从静态问答向动态交互环境发展：

| 基准 | 作者/机构 | Venue/年份 | 评估维度 |
|------|-----------|------------|----------|
| **AgentBench** | Liu et al. (清华/智谱) | ICLR 2024 | 8个环境；多轮推理与决策；发现长程推理为主要瓶颈 |
| **WebArena** | Zhou et al. (CMU/Meta等) | ICLR 2024 | 自托管多网站；Agent需完成多步真实网页任务 |
| **GAIA** | Mialon et al. (Meta/HuggingFace) | ACL 2024 | 466道真实问题；需综合搜索、文件处理、代码执行 |
| **ToolEval/ToolBench** | Qin et al. (清华) | arXiv 2023 | 16000+真实API；多轮工具调用正确性评估 |
| **OSWorld** | Xie et al. (港大等) | NeurIPS 2024 | 跨操作系统桌面操作；369个任务；基于执行脚本评估 |
| **SWE-bench** | Yang et al. (Princeton) | NeurIPS 2024 | 真实GitHub Issue；Agent需阅读代码库并提交修复补丁 |

### 6.4 多智能体协作

**核心问题**：多Agent辩论何时有效、何时有害？如何设计通信协议以最大化协作效率同时避免信息冗余？涌现行为的可控性与可预测性？

多智能体协作从简单角色扮演（CAMEL）到结构化工作流（MetaGPT），从固定辩论（Du et al.）到自适应辩论（DOWN, 2025），核心挑战是**平衡效率与多样性**。EMNLP 2025的研究揭示了**隐式共识优于显式协调**的发现[14]。

### 6.5 安全与对齐

**核心问题**：如何在增强Agent能力的同时确保安全性？工具幻觉的根本原因和缓解机制？权限管理的细粒度控制如何实现？

2025年发现了**推理增强与工具幻觉之间的根本矛盾**（能力-可靠性权衡）[15]：推理增强方法不成比例地坍缩工具可靠性相关表示。对齐的副作用研究表明，在良性数据集上微调也会退化对齐能力[16]。IntentGuard等框架提出了通过意图对齐维护Agent安全性的方案[17]。

---

## 7. 前沿与新兴方向

### 7.1 具身智能体（Embodied Agent）

具身智能体是LLM Agent在物理/仿真环境中的具体应用。**Voyager**（NVIDIA, 2023）是首个LLM驱动的具身终身学习Agent，在Minecraft中获取3.3倍更多物品，技能可组合且可迁移[18]。2024年为转折年，从聊天式交互转向专用LLM机器人接口和VLA（Vision-Language-Action）系统[19]。

### 7.2 Web Agent

Web Agent致力于让LLM在真实网页上自主完成任务。**WebVoyager**（ACL 2024）是首个端到端多模态Web Agent[20]。**Mind2Web**系列基准（2023/2025）揭示了多数最新Agent不及简单基线SeeAct的现状[21]，表明该领域仍有大量提升空间。

### 7.3 代码Agent

代码Agent从简单的代码补全发展到端到端工程修复。**SWE-agent**（NeurIPS 2024）通过设计Agent-Computer Interface (ACI)抽象层，使LLM能高效与代码库交互并解决真实GitHub Issue[22]。**LATM**（Large Language Models as Tool Makers）提出了LLM自创工具、轻量模型使用的闭环框架[23]。

### 7.4 Agent个性化

Agent个性化研究始于Generative Agents（UIST 2023），25个具有独特个性、记忆和社会关系的Agent在沙盒小镇中自主生活，展现了**个性化行为和社会涌现**现象[9]。这是Agent从工具走向"数字人"的关键方向。

### 7.5 多模态Agent

多模态Agent的核心是让LLM能处理和生成多种模态的信息。**HuggingGPT**（NeurIPS 2023）展示了LLM作为中央控制器调度视觉、语言、音频等多种AI模型的范式[24]。

### 7.6 效率优化

2025年的"Toward Efficient Agents"综述将Agent核心组件定义为需优化的效率目标[25]：**Memory**需有界上下文（压缩/检索）以减少token消耗；**Tool Learning**需预算化工具使用和缓存机制；**Planning**需层次化规划和剪枝搜索以减少推理步骤和延迟。

---

## 8. 研究趋势与展望

<!-- 图3位置: LLM Agent研究热点时间线（2021-2026），该图表以交互式时间线形式展示了各年度的研究热点分布，包括论文数量变化和关键研究方向的出现时间。 -->

### 8.1 六大发展趋势

> **趋势一：记忆从"被动存储"走向"主动反思与经验抽象"**
>
> 从简单的上下文窗口扩展到结构化记忆网络（Generative Agents -> Hindsight），核心是从被动记录到主动学习和知识抽象。

> **趋势二：推理从线性链到树/图搜索再到MCTS**
>
> 从CoT到ToT、GoT、LATS、RECAP，呈现从浅层推理到深度搜索的清晰技术路径，ReAct统一推理与行动成为2023年的基石工作。

> **趋势三：评估从静态问答到动态交互**
>
> 从MMLU等静态基准到AgentBench、WebArena、OSWorld等动态交互环境，基准向更高保真度和更广覆盖面发展。

> **趋势四：多Agent从简单角色扮演到结构化工作流**
>
> 从CAMEL到MetaGPT，从固定辩论到自适应辩论，核心挑战是平衡协作效率与多样性，避免信息冗余。

> **趋势五：安全从被动防御到主动意图对齐**
>
> 发现推理增强与工具幻觉的根本矛盾，研究从被动防护转向主动意图对齐（如IntentGuard），能力-可靠性权衡成为核心难题。

> **趋势六：应用从仿真到真实世界**
>
> 具身Agent从Minecraft走向真实机器人（VLA系统），Web Agent从简化环境走向真实网站，代码Agent从简单补全走向端到端工程修复。

### 8.2 开放研究问题

基于对现有文献的系统梳理，以下问题仍待解决：

1. **形式化理论的缺失**：绝大多数工作采用概念性描述，仅POMDP形式化定义提供数学基础，但尚未被广泛采用。
2. **长期自主交互的可扩展性**：记忆膨胀、计划漂移、工具幻觉等在长horizon任务中仍严重。
3. **多Agent涌现行为的可控性**：emergent行为虽有趣但难以预测和控制，缺乏理论解释。
4. **能力-可靠性权衡**：推理能力增强往往牺牲可靠性，如何同时提升两者是核心挑战。
5. **评估的标准化**：基准众多但缺乏统一标准，过拟合风险高。
6. **Agent安全与价值对齐**：自主Agent的权限管理和价值对齐仍缺乏成熟方案。

### 8.3 对学位论文选题的建议

基于以上分析，以下几个方向适合作为学位论文选题：

- **记忆机制的深度研究**：结构化记忆网络设计、经验学习与泛化
- **高效规划方法**：层次化规划、搜索剪枝、动态规划
- **多Agent协作机制**：自适应通信协议、涌现行为分析
- **Agent评估方法学**：标准化评估框架、泛化性度量
- **安全与对齐**：工具幻觉缓解、权限管理、意图对齐
- **特定领域的Agent应用**：代码Agent、Web Agent、具身Agent

---

## 参考文献

1. Wang et al., "A Survey on Large Language Model based Autonomous Agents", Frontiers of Computer Science, 2024 (CCF-B). https://doi.org/10.1007/s11704-024-40231-1
2. Russell & Norvig, "AI: A Modern Approach", 2003. 经典Agent定义引用.
3. Xi et al., "The Rise and Potential of Large Language Model Based Agents: A Survey", arXiv:2309.07864, 2023. https://arxiv.org/abs/2309.07864
4. Cheng et al., "Exploring Large Language Model based Intelligent Agents: Definitions, Methods, and Prospects", arXiv:2401.03428, 2024. https://arxiv.org/abs/2401.03428
5. Chowa et al., "From Language to Action: A Review of Large Language Models as Autonomous Agents and Tool Users", Artificial Intelligence Review, 2026. https://doi.org/10.1007/s10462-025-11471-9
6. Arunkumar et al., "Agentic AI: Architectures, Taxonomies, and Evaluation of LLM Agents", arXiv:2601.12560, 2026. https://arxiv.org/abs/2601.12560
7. Luo et al., "From Storage to Experience: A Survey on the Evolution of LLM Agent Memory Mechanisms", arXiv:2605.06716, 2026. https://arxiv.org/abs/2605.06716
8. Shinn et al., "Reflexion: Language Agents with Verbal Reinforcement Learning", NeurIPS 2023. https://arxiv.org/abs/2303.11366
9. Park et al., "Generative Agents: Interactive Simulacra of Human Behavior", UIST 2023. https://arxiv.org/abs/2304.03442
10. Yao et al., "Tree of Thoughts: Deliberate Problem Solving with Large Language Models", NeurIPS 2023. https://arxiv.org/abs/2305.10601
11. Besta et al., "Graph of Thoughts: Solving Elaborate Problems with Large Language Models", AAAI 2024. https://arxiv.org/abs/2308.09687
12. Zhou et al., "Language Agent Tree Search (LATS) Unifies Reasoning, Acting, and Planning", ICML 2024. https://arxiv.org/abs/2310.04406
13. RECAP: Recursive Context-Aware Reasoning and Planning for LLM Agents, NeurIPS 2025.
14. "The Hidden Strength of Disagreement: Consensus-Diversity Tradeoff in Adaptive Multi-Agent Systems", EMNLP 2025.
15. "The Reasoning Trap: How Enhancing LLM Reasoning Amplifies Tool Hallucination", arXiv:2510.22977, 2025. https://arxiv.org/abs/2510.22977
16. "The Unintended Trade-off of AI Alignment: Balancing Hallucination Mitigation and Safety", arXiv:2510.07775, 2025. https://arxiv.org/abs/2510.07775
17. "IntentGuard: Safeguard LLM Agents via Intent Alignment", 2025.
18. Wang et al., "Voyager: An Open-Ended Embodied Agent with Large Language Models", TMLR 2024. https://arxiv.org/abs/2305.16291
19. "Towards Embodied Agentic AI: Review and Classification of LLM/VLM-Driven Robot Autonomy", arXiv:2508.05294, 2025. https://arxiv.org/abs/2508.05294
20. "WebVoyager: Building an End-to-End Web Agent with Large Multimodal Models", ACL 2024.
21. Deng et al., "Mind2Web / Online-Mind2Web", 2023/2025.
22. Yang et al., "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering", NeurIPS 2024. https://arxiv.org/abs/2402.09171
23. Cai et al., "Large Language Models as Tool Makers (LATM)", arXiv:2305.17126, 2023. https://arxiv.org/abs/2305.17126
24. Shen et al., "HuggingGPT: Solving AI Tasks with ChatGPT and its Friends in Hugging Face", NeurIPS 2023. https://dl.acm.org/doi/10.5555/3666122.3667779
25. "Toward Efficient Agents: A Survey of Memory, Tool Learning, and Planning", arXiv:2601.14470, 2025. https://efficient-agents.github.io/
26. Yao et al., "ReAct: Synergizing Reasoning and Acting in Language Models", ICLR 2023. https://arxiv.org/abs/2210.03629
27. Karpas et al., "MRKL Systems: A Modular, Neuro-Symbolic Architecture", arXiv:2205.00445, 2022. https://arxiv.org/abs/2205.00445
28. Schick et al., "Toolformer: Language Models Can Teach Themselves to Use Tools", NeurIPS 2023. https://arxiv.org/abs/2302.04761
29. Li et al., "CAMEL: Communicative Agents for 'Mind' Exploration of Large Language Model Society", NeurIPS 2023. https://arxiv.org/abs/2303.17760
30. Wu et al., "AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation", arXiv:2308.08155, 2023. https://arxiv.org/abs/2308.08155
31. Hong et al., "MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework", ICLR 2024. https://arxiv.org/abs/2308.00352
32. Qian et al., "ChatDev: Communicative Agents for Software Development", ACL 2024 Findings. https://arxiv.org/abs/2307.07924
33. Chen et al., "AgentVerse: Facilitating Multi-Agent Collaboration and Exploring Emergent Behaviors", ICLR 2024. https://openreview.net/forum?id=EHg5GDnyq1
34. Du et al., "Improving Factuality and Reasoning in Language Models through Multiagent Debate", arXiv:2305.14325, 2023. https://arxiv.org/abs/2305.14325
35. Qin et al., "ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs", arXiv:2307.16789, 2023. https://arxiv.org/abs/2307.16789
36. Yang et al., "Auto-GPT for Online Decision Making: Benchmarks and Additional Opinions", arXiv:2306.02224, 2023. https://arxiv.org/abs/2306.02224
37. Liu et al., "AgentBench: Evaluating LLMs as Agents", ICLR 2024. https://arxiv.org/abs/2308.03688
38. Zhou et al., "WebArena: A Realistic Web Environment for Building Autonomous Agents", ICLR 2024. https://arxiv.org/abs/2307.13854
39. Mialon et al., "GAIA: A Benchmark for General AI Assistants", ACL 2024. https://arxiv.org/abs/2311.12983
40. Xie et al., "OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments", NeurIPS 2024. https://arxiv.org/abs/2404.07972
41. Wang et al., "Plan-and-Solve Prompting: Improving Zero-Shot Chain-of-Thought Reasoning", ACL 2023. https://arxiv.org/abs/2305.04091
42. "Hindsight is 20/20: Building Agent Memory that Retains, Recalls, and Reflects", arXiv:2512.12818, 2024. https://arxiv.org/abs/2512.12818
43. He et al., "Frontiers of Large Language Model-Based Agentic Systems — Construction, Efficacy and Safety", CIKM 2024. https://doi.org/10.1145/3627673.3679105
44. Luo et al., "Large Language Model Agent: A Survey on Methodology, Applications and Challenges", arXiv:2503.21460, 2025. https://arxiv.org/abs/2503.21460
45. Zhang et al., "Generalizability of Large Language Model-Based Agents: A Comprehensive Survey", ACM Computing Surveys, 2026. https://doi.org/10.1145/3794858
46. "Debate Only When Necessary (DOWN): Adaptive Multi-Agent Debate", arXiv:2504.05047, 2025. https://arxiv.org/abs/2504.05047
47. Qin et al., "Tool Learning with Foundation Models", arXiv:2304.08354, 2023. https://arxiv.org/abs/2304.08354
48. "BrowserArena: A Live Web Agent Evaluation Platform", arXiv:2510.02418, 2024. https://arxiv.org/abs/2510.02418
