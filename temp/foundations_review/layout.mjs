import {change, before, line} from './edit.mjs';

change(13,'以$D=\\diag(2,2,1)$为例，特征值$2$的空间是','例如对角元为$2,2,1$时，特征值$2$的空间是');
line(8,'则$\\dim V=k+m$。可以证明',String.raw`则$\dim V=k+m$。要证明后$m$个向量的像构成一组基，先取任意输出$\vv y=T\vv x$，把输入写成
$$
\vv x=\sum_{i=1}^k a_i\vv u_i+\sum_{j=1}^m c_j\vv v_j.
$$
由于$\vv u_i$在核中，输出只剩$\vv y=\sum_j c_jT\vv v_j$，所以这些像能张成全部输出。若它们的组合$\sum_j c_jT\vv v_j$为零，则$\sum_j c_j\vv v_j$在核中。它也能用$\vv u_i$表示；移项后得到整组基的一个零组合，所以各$c_j$都为零。这就验证了线性无关，故像的维数是$m$。输入空间的维数等于核与像的维数之和。`);

before(16,'主成分与奇异值分解是同一件事',String.raw`\cref{fig:pca_score_route}把刚才的中间结果串起来。横排的观测先减去每列均值，内积只产生一个得分；重构时，先把这个数送回二维主轴，再把坐标原点移回原来的位置。中心化和还原涉及平移，降到一个坐标时则去掉了垂直主轴的分量，因此重构点一般与原观测不同。

\begin{figure}[H]
    \boxedimage[width=.91\textwidth]{figures/part_03/p3_ch06/pca_score_route.pdf}
    \caption{同一条观测经过中心化、取主成分坐标和重构}
    \label{fig:pca_score_route}
\end{figure}`);

