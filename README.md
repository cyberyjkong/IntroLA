# 线性代数入门教程

*Introduction to Linear Algebra*

一本面向初次接触线性代数读者的中文教材，从线性方程组出发，逐步学习向量、矩阵、空间结构、特征值、正交投影与矩阵分解，再将这些工具用于回归、降维和数据处理。

作者为 **偷书的孔乙己**。本仓库提供教材 PDF、LaTeX 正文源码及可独立编译的教学插图源码。

**[在线阅读教材](main.pdf) · [查看正文源码](chapters/) · [查看插图源码](figures/)**

当前版本共 **174页、16章、56张正文插图**，另含封面插图。页数从 PDF 封面起计算，后续修订可能变化。

## 适合谁读

本书适合会解简单二元一次方程、熟悉平面直角坐标和基本代数运算，但尚未系统学习线性代数的读者。阅读主线无需编程或机器学习基础，涉及微积分的内容作为拓展阅读。

书中先从具体问题说明为什么需要一个概念，再给出定义、计算与推导，随后回到算例和图形核对结果。购物小票、饲料配方、库存调拨、街区地图和四年产量数据贯穿相关章节，帮助读者理解同一套数学工具如何解释不同问题。

重要计算说明矩阵尺寸、符号含义和适用条件，并讨论条件失效时会发生什么。正文以已经展开的算例和推导帮助理解，章末用简短过渡衔接后续内容。

## 全书目录

### 第一部分　从线性方程组到向量与矩阵

| 章 | 内容 |
| --- | --- |
| 1 | 线性方程组与消元法 |
| 2 | 向量、线性组合与方程组的重新表达 |
| 3 | 线性相关、线性无关与解的结构 |
| 4 | 线性变换与矩阵运算 |
| 5 | 可逆矩阵、初等矩阵与矩阵方程 |

### 第二部分　从向量集合到空间结构与特征方向

| 章 | 内容 |
| --- | --- |
| 6 | 向量空间、子空间、基与维数 |
| 7 | 矩阵的秩与线性方程组理论 |
| 8 | 坐标变换与线性映射的矩阵表示 |
| 9 | 行列式及其作用 |
| 10 | 特征值、特征向量与矩阵对角化 |

### 第三部分　从正交几何到最佳逼近与数据应用

| 章 | 内容 |
| --- | --- |
| 11 | 内积、正交性与标准正交基 |
| 12 | 正交投影、最小二乘与QR分解 |
| 13 | 实对称矩阵与正交对角化 |
| 14 | 二次型、合同变换与正定性 |
| 15 | 奇异值分解与低秩近似 |
| 16 | 线性代数在数据分析与机器学习中的基础应用 |

封底前另设“进一步阅读的方向”，介绍数值线性代数、矩阵分析与优化，以及代数和分析方向的学习衔接。

## 怎么阅读

第一次学习时，建议按章节顺序阅读。第1至5章建立消元、线性组合和矩阵运算的基础，第6至10章在此基础上讨论空间、基与特征方向，第11至15章引入长度、正交性和最佳逼近。

遇到计算时，可以在纸上跟着做一遍，核对每个中间结果。读图时先看坐标轴和向量所在的空间，再把图上的箭头、投影点与正文公式对应起来。读到“唯一”“可逆”“正定”等结论时，同时留意其成立条件。

第16章可以按兴趣分主题阅读。回归接在第12章之后，PCA结合第13章和第15章，全连接层的矩阵运算可结合第4章，图像压缩则接在第15章之后。

## 源码结构

```text
.
├── README.md                 # 项目说明
├── main.pdf                  # 已编译教材
├── main.tex                  # 主文档与统一符号
├── template.cls              # 排版模板
├── chapters/
│   ├── front_cover.tex       # 封面与关于本书
│   ├── preface.tex           # 前言
│   ├── part_01/              # 第1至5章
│   ├── part_02/              # 第6至10章
│   ├── part_03/              # 第11至16章
│   └── back_cover.tex        # 进一步阅读与封底
├── figures/
│   ├── front_cover/          # 封面图
│   ├── part_01/              # 第一部分的独立图源与PDF
│   ├── part_02/              # 第二部分的独立图源与PDF
│   └── part_03/              # 第三部分的独立图源与PDF
├── .vscode/                  # LaTeX Workshop配置
└── temp/                     # 本地编译、核算与备份文件
```

插图通常采用同目录、同文件名的 `.tex` 与 `.pdf` 配对保存。正文读取图件 PDF，修改图源后需先重新编译该图，再编译主文档。

## 本地编译

### 环境

使用 **XeLaTeX** 编译。建议安装较新的完整 TeX Live，或包含所需宏包的 MiKTeX。主文档使用 `ctex` 和 Fandol 中文字体，插图使用 TikZ、PGFPlots 和 `standalone`，排版还依赖 `tcolorbox`、`booktabs`、`hyperref` 等宏包。

下列命令均在包含 `main.tex` 的仓库根目录执行。仓库已经提供在用插图的 PDF，直接编译教材时可使用这些图件。

### 编译整本教材

在 Windows PowerShell 中执行以下命令。辅助文件写入 `temp/build/`，连续编译三遍后，将成品更新到根目录。

```powershell
New-Item -ItemType Directory -Force -Path `
    temp/build/chapters/part_01, `
    temp/build/chapters/part_02, `
    temp/build/chapters/part_03 | Out-Null

foreach ($pass in 1..3) {
    xelatex -interaction=nonstopmode -halt-on-error -file-line-error `
        -output-directory=temp/build main.tex
    if ($LASTEXITCODE -ne 0) {
        throw "第 $pass 遍编译失败，请检查 temp/build/main.log"
    }
}

Copy-Item -LiteralPath temp/build/main.pdf -Destination main.pdf
```

三遍编译用于更新目录、图号和交叉引用。最终日志位于 `temp/build/main.log`。出现错误时先根据日志定位问题，再重新编译。

### 单独编译插图

以第15章的伪逆图为例，在仓库根目录执行以下命令。

```powershell
New-Item -ItemType Directory -Force -Path temp/figure-build | Out-Null

xelatex -interaction=nonstopmode -halt-on-error -file-line-error `
    -output-directory=temp/figure-build `
    figures/part_03/p3_ch05/pseudoinverse_residual.tex

if ($LASTEXITCODE -ne 0) {
    throw "插图编译失败，请检查 temp/figure-build/pseudoinverse_residual.log"
}

Copy-Item -LiteralPath temp/figure-build/pseudoinverse_residual.pdf `
    -Destination figures/part_03/p3_ch05/pseudoinverse_residual.pdf
```

替换其中的图源路径和文件名即可编译其他插图。更新图件后，再执行整本教材的三遍编译。

### 使用 VS Code

安装 LaTeX Workshop 扩展后，打开仓库根目录并编译 `main.tex`。现有 `.vscode/settings.json` 使用 `latexmk` 调用 XeLaTeX，并将辅助文件放入 `temp/`。使用这套配置时，需同时安装 `latexmk` 及其运行所需的 Perl 环境。

## 勘误与改进

欢迎通过仓库的 Issues 反馈问题。为便于定位，请提供以下信息。

- 所在章节、小节和PDF页码，并注明是阅读器页码还是印刷页码。
- 有问题的原文、公式或图号。
- 认为有误或难以理解的原因，以及可复现的计算过程。

提交源码修改时，请尽量保持改动集中。数学修订应核对维度、条件和边界情形，图件修订应同步更新图源与PDF。新增符号沿用主文档的宏约定，图号与引用应能在通编后正确解析。

## 上传文件

发布时提交 `README.md`、`main.tex`、`main.pdf`、`template.cls`、`chapters/` 中的正文源码，以及 `figures/` 中在用的图源和PDF。`.vscode/settings.json` 可随仓库提供，方便复用编译配置。

`temp/` 含本地备份与构建过程文件，应在上传前通过 `.gitignore` 排除。`.aux`、`.log`、`.fls`、`.fdb_latexmk`、`.toc`、`.out`、`.synctex.gz` 等生成文件也可排除。保留 `main.pdf` 和在用的插图PDF，下载后即可阅读和编译。

## 使用说明

本书作者为偷书的孔乙己。资料供个人学习与交流使用，商业使用须取得许可。具体使用范围以书内说明及权利人的授权为准。

排版模板中的维护者信息和既有署名应随源码保留。
