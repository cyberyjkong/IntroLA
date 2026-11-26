import './corrections.mjs';
import './part1.mjs';
import './part2.mjs';
import './part3.mjs';
import {chapterTail} from './part4.mjs';
import {change, read, removeChecks, save} from './edit.mjs';

removeChecks();

const last=read('chapters/part_03/p3_ch06.tex');
const lastStart=last.indexOf(String.raw`\section{进一步阅读的方向}`);
const lastEnd=last.lastIndexOf(String.raw`\end{quote}`)+String.raw`\end{quote}`.length;
if (lastStart<0 || lastEnd<=lastStart) throw Error('Unexpected chapter 16 tail');
change(16,last.slice(lastStart,lastEnd),chapterTail);

const back='chapters/back_cover.tex';
const tail=read(back);
const start=tail.indexOf('        本版新增的正文');
const end=tail.indexOf(String.raw`    \end{tcolorbox}`,start);
if (start<0 || end<0) throw Error('Unexpected back matter');
change(back,tail.slice(start,end),String.raw`        \textbf{数值线性代数。}从第5章的LU、第12章的QR和第15章的SVD接着读。入门计算把数值看成精确的，实际运算每一步都可能舍入。下一步可以比较同一个近相关方程组在不同求解方法下的表现，学习怎样判断误差是否可以接受，以及什么时候应改用另一种分解。

        \textbf{矩阵分析与优化。}从第13章的特征分解和第14章的二次型接起。二次型的等值线已经显示，不同方向上函数值增长的快慢可能差很多。继续学习时，可以研究这些方向怎样影响迭代求最小值的速度，以及加入约束后最优点会移到哪里。

        \textbf{代数方向。}从第6章的基和第8章的线性映射接起。可先比较实数、复数等不同标量域上的向量空间，理解方程可解性为何随标量域而变。再学习把标量由域推广到环的模，看看哪些关于基和表示唯一性的结论仍能成立。

        \textbf{分析方向。}从第11章的内积和第12章的投影接起。第6章已把函数看成向量；下一步可以用内积量两个函数之间的距离，研究如何用有限个简单函数逼近一个较复杂的函数，再理解维数无限时为何还需要讨论收敛。
`);
change(back,'% 1. 倒数第二页：编写说明','% 1. 封底前的进一步阅读页');
change(back,'white}编写说明','white}进一步阅读的方向');
change(back,String.raw`\pagestyle{empty}

\vspace*{\fill}`,String.raw`\pagestyle{empty}
\phantomsection
\addcontentsline{toc}{chapter}{进一步阅读的方向}

\vspace*{\fill}`);
change('chapters/preface.tex','第16章是综合运用，可以在学完第12章和第15章之后单独阅读。','第16章是综合运用。线性回归从第12章接起，主成分分析用到第13章的谱分解和第15章的奇异值分解，全连接层可以结合第4章的矩阵乘法阅读。');
for (const stage of ['./extra1.mjs', './extra2.mjs', './extra3.mjs', './depth1.mjs', './depth2.mjs', './layout.mjs', './pagefit.mjs', './finish.mjs']) {
  await import(stage);
}
save();

