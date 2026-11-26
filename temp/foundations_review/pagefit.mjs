import {change, line} from './edit.mjs';

change(3,'把右端改成$4$时，只需在相同方向前加特解$(4,0,0)^{\\mathsf T}$。这与第1章直接写参数的答案一致，但现在能指出哪个向量负责满足右端，哪两个向量负责保持右端不变。饲料例只有一个独立调整方向；这次由于只有一条独立等式，保留下来的是两个方向。','把右端改成$4$时，在相同方向前加特解$(4,0,0)^{\\mathsf T}$，就恢复第1章的参数解。');
change(3,String.raw`width=.82\textwidth]{figures/part_01/p1_ch03/feed_feasible_interval.pdf}`,String.raw`width=.75\textwidth]{figures/part_01/p1_ch03/feed_feasible_interval.pdf}`);
change(7,String.raw`width=.82\textwidth]{figures/part_02/p2_ch02/redundant_or_conflicting.pdf}`,String.raw`width=.73\textwidth]{figures/part_02/p2_ch02/redundant_or_conflicting.pdf}`);
change(13,String.raw`width=.57\textwidth]{figures/part_03/p3_ch03/same_eigenspace_orthogonalize.pdf}`,String.raw`width=.52\textwidth]{figures/part_03/p3_ch03/same_eigenspace_orthogonalize.pdf}`);
line(13,'这里的关键是同一特征空间内各方向',String.raw`若把矩阵改成$\diag(2,3,1)$，$\vv u$就不再是特征向量。它的两个非零分量各乘不同的数，输出偏离原方向。可以在同一特征空间内换基，但混合不同特征值的方向一般得不到特征向量。`);
change(15,String.raw`\section{从$A^{\mathsf{T}}A$出发}`,String.raw`\section{\texorpdfstring{从$A^{\mathsf{T}}A$出发}{从转置与原矩阵的乘积出发}}`);
change('chapters/back_cover.tex','\\clearpage\n\\cleardoublepage\n\\thispagestyle{empty}',String.raw`\clearpage
\begingroup
    \pagestyle{empty}
    \cleardoublepage
\endgroup
\thispagestyle{empty}`);

