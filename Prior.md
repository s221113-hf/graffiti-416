# 416 独立复查记录

2026-12-23。核对 [UHD 题库](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/index.html) 的 [题目 JSON](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/files/conjectures.json) 与本地快照。id 416，2010 年 6 月，所见 status 为 open，substatus 为 null。假设连通、阶大于二、直径至多二，结论为 |H| ≥ isolates(N(N(P))) − 2。题库状态不能证明无人解决。

[定义 JSON](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/files/definitions.json) 中 14、105、115 分别对应直径、临界独立数和孤立点数，另查 46 的集合开邻域。115 定义的是图的孤立点数，题目把它作用于顶点集，本文采用该集合诱导子图的解释。[Short](https://arxiv.org/abs/1509.05057) 的 diadem 是这里的 H，nucleus 是相应的交集。因而集合版加强结论可写为 P ⊆ nucleus(G) ⊆ diadem(G)，另有 isolates(N(N(P))) = |P|。

## 文献重叠与范围

- [Larson，The Critical Independence Number and an Independence Decomposition，第 2 页](https://math1um.github.io/Research/r10.pdf#page=2) 提及三阶及以上图的最大临界独立集包含所有叶子。若理解为对每个这样的集合成立，范围过宽。
- [Levit 与 Mandrescu，第 2 页](https://arxiv.org/pdf/1407.7368#page=2) 明确把非二点完全图分量的叶子放入每个按包含关系极大的临界独立集。按这里的定义，下例也排除了这项无直径限制的全称断言。
- 四点路径 1–2–3–4 有完美匹配 12、34。任一独立集中的点经匹配映到互异邻点，故差值至多零，大小至多二。集合 {2,4} 的邻域为 {1,3}，差值零且大小二，故既是最大临界独立集，也按包含关系极大，但漏掉叶子 1。路径直径为三，不违反 416。这个例子没有否定“存在一个包含所有叶子的集合”的读法。
- [Critical sets, crowns, and local maximum independent sets，推论 3.13](https://arxiv.org/pdf/2008.04587) 的临界独立集可扩张到某个最大临界独立集，是存在性结果，不能单凭它推出每个最大临界独立集都包含 P。

独立检索组合包括 Graffiti.pc / WOWII / Written on the Wall II 与 416、isolates(N(N(P)))、pendants、maximum critical independent sets、diameter two、universal vertex、nucleus、diadem，并定向检索 GitHub、GitLab、arXiv 等。未定位到明确按 416 题号给出同一证明的公开条目。旧文在叶子包含问题上有实质重叠。索引、未公开稿和其他表述均有限制，不主张首解。Lean 证明直接使用题设，未假定旧文断言。
