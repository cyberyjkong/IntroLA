import {change, line, before} from './edit.mjs';

line(7,'边界情形也适用。若$A$是', '');
before(7,'\\section{用消元计算秩}',String.raw`秩为零时，列空间只含零向量，而所有输入都在零空间里。比如$A$是$2\times3$零矩阵，右端为零时三个未知量都自由。若取右端$(0,1)^{\mathsf T}$，第二行就是$0=1$，没有解。零空间的维数只能在已知相容后用来判断解的自由度。`);
change(7,'用具体的方程组体会这三种情形。仍取上文的$A$。\n\n取','仍用上文的$A$比较两个右端。取');

change(8,String.raw`\textbf{求导。}`,String.raw`\textbf{拓展例：求导。}`);
change(8,String.raw`\textbf{积分。}`,String.raw`\textbf{拓展例：积分。}`);
change(8,'注意$D$把三次以下的多项式变成二次以下的，把二次的变成一次的','注意$D$把次数至多为$2$的多项式变成次数至多为$1$的多项式');
change(8,'它满足齐次性却不满足可加性','它不满足可加性');
change(8,'求导算子提供了一个直观的例子。','沿用前面的求导拓展例。');

for (const heading of ['从向量集合到空间结构与特征方向','从正交几何到最佳逼近与数据应用']) {
  const part=String.raw`\part{`+heading+'}';
  change('main.tex',part,String.raw`\clearpage
\begingroup
    \pagestyle{empty}
    \cleardoublepage
\endgroup
`+part);
}

