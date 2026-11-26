import {before, after, line, change} from './edit.mjs';

before(11,'\\section{Gram–Schmidt 正交化}',String.raw`若道路不与坐标轴平行，沿路分量也要靠内积计算。取路的正向为$\vv d=(1,2)^{\mathsf T}$，小车速度为$\vv v=(4,3)^{\mathsf T}$，单位为米每秒。方向向量$\vv d$的长度是$\sqrt5$，单位方向为$\vv q=\vv d/\sqrt5$。沿路的有符号速率是
$$
\vv q^{\mathsf T}\vv v=\frac{4+2\cdot3}{\sqrt5}=2\sqrt5 .
$$
它是一个数。乘回单位方向才得到沿路速度向量$\vv p=2\sqrt5\,\vv q=(2,4)^{\mathsf T}$。侧向速度是$\vv v-\vv p=(2,-1)^{\mathsf T}$。它与道路方向的内积为$2-2=0$，所以这两个向量确实分别沿路和垂直于路。

还能用长度核算。原速度长度平方是$4^2+3^2=25$，沿路部分是$2^2+4^2=20$，侧向部分是$2^2+(-1)^2=5$，恰好有$25=20+5$。若沿路速率算成负数，只表示速度在该方向上的分量指向反向。把道路方向$\vv d$换成$-\vv d$会使有符号速率反号，但单位方向也反号，乘回去得到的向量$\vv p$保持原样。`);

before(11,'每一步都保证了新向量',String.raw`看看第一次相减为何一定垂直。设第一个方向为非零的$\vv u_1$，把第二个输入写作$\vv v_2$。若从$\vv v_2$减去$c\vv u_1$，所得余量要与$\vv u_1$正交，就必须有
$$
0=\vv u_1^{\mathsf T}(\vv v_2-c\vv u_1)
=\vv u_1^{\mathsf T}\vv v_2-c\|\vv u_1\|^2 .
$$
由于$\|\vv u_1\|^2>0$，这个条件唯一确定$c$。例如$\vv u_1=(1,1)^{\mathsf T}$，$\vv v_2=(2,0)^{\mathsf T}$，分子和分母都是$2$，所以$c=1$。去掉$(1,1)^{\mathsf T}$后剩$(1,-1)^{\mathsf T}$，与$\vv u_1$点积为$0$。原来的两个向量可以由新的两个向量反求，所以这里改变了方向的选法，却保留了它们张成的平面。`);

before(12,'这两个等式还有统计上的解释。',String.raw`这里有两个不同的坐标空间。在年份和产量组成的平面里，每个点$(t_i,y_i)$都有一条从预测点$(t_i,\hat y_i)$出发的竖直误差线。四条竖直线的有符号长度汇成一个$\R^4$向量：
$$
\vv e=\begin{pmatrix}1-0.9\\2-1.8\\2-2.7\\4-3.6\end{pmatrix}
=\begin{pmatrix}0.1\\0.2\\-0.7\\0.4\end{pmatrix},
\qquad \|\vv e\|^2=0.01+0.04+0.49+0.16=0.70 .
$$
在$\R^4$里，四个预测值合成一个点$A\hat{\vv x}$，$\vv e$正交于由设计矩阵两列张成的平面。两幅图用不同空间表达同一个目标，最小化的都是上式这四个数的平方和。特别是第三年预测偏高，所以第三个分量为负；取平方后仍应把它计入误差。

只允许使用水平线时，四个预测值必须相同。令共同预测值为$c$，平均产量为$\bar y=2.25$，则
$$
\sum_{i=1}^4(y_i-c)^2
=\sum_{i=1}^4(y_i-\bar y)^2+4(c-\bar y)^2.
$$
交叉项为零，因为四个$y_i-\bar y$的和为零。水平线的最佳高度是$\bar y$，其平方和为$1.5625+0.0625+0.0625+3.0625=4.75$。允许斜率变化后，最佳平方和降到$0.70$。这个比较量化了“年份”这一列给拟合带来的改善。`);

before(12,'\\section{QR分解}',String.raw`把模型的两列都改成全$1$时，四个预测值都等于$a+b$。上面的水平线计算仍适用，误差平方和是$4.75+4(a+b-2.25)^2$，所以达到最小值的条件是$a+b=2.25$。例如$(a,b)=(2.25,0)$和$(1,1.25)$都给同一个预测向量$(2.25,2.25,2.25,2.25)^{\mathsf T}$。两组系数之差是$(1.25,-1.25)^{\mathsf T}$，乘以这个设计矩阵后为零。

因此“最优拟合向量唯一”说的是$\R^4$里的点；“系数能否唯一”说的是$\R^2$里哪些点被送到该拟合向量。原来的常数列和年份列线性无关：若$a+bt_i$在四年都等于零，先用$t_i=0$得$a=0$，再用$t_i=1$得$b=0$。因此原模型中两组不同的系数不可能有同一预测；重复常数列的模型则可以。`);

line(12,'这两个等式还有统计上的解释。',String.raw`刚才核对的两个正交条件还说明拟合直线经过数据的中心。由残差和为零，四个预测值的平均等于实际产量的平均。由于预测值是$a+bt_i$，平均后就是$a+b\bar t$，代入得到$0.9+0.9\cdot1.5=2.25$。又因为$\sum_i e_i=0$，加权和$\sum_i t_ie_i=0$等价于$\sum_i(t_i-\bar t)e_i=0$，所以样本协方差为零。`);

before(13,'\\section{一个含重特征值的例子}',String.raw`用图中同一个$\vv x=(3/2,1/2)^{\mathsf T}$逐项读出投影。两个单位方向为$\vv q_1=(1,1)^{\mathsf T}/\sqrt2$与$\vv q_2=(1,-1)^{\mathsf T}/\sqrt2$，所以
$$
\vv q_1^{\mathsf T}\vv x=\frac{3/2+1/2}{\sqrt2}=\sqrt2,\qquad
\vv q_2^{\mathsf T}\vv x=\frac{3/2-1/2}{\sqrt2}=\frac{1}{\sqrt2}.
$$
把这两个数分别乘回各自的单位方向，得到$\vv p_1=(1,1)^{\mathsf T}$和$\vv p_2=(1/2,-1/2)^{\mathsf T}$。相加恢复原向量$\vv x$，说明分解时没有丢失任何分量。再分别乘$4$与$2$，得到$(4,4)^{\mathsf T}$与$(1,-1)^{\mathsf T}$，相加为$(5,3)^{\mathsf T}$。用原矩阵直接乘，两个输出分别是$3\cdot(3/2)+1/2=5$和$3/2+3\cdot(1/2)=3$。

从图的前两格转到第三格时，加的是已经伸缩过的两支箭头。若把输入改成$(1,1)^{\mathsf T}$，第二个内积会变为零，图中的第二支分量就消失，结果只沿第一个特征方向。这样的输入正是第10章所说的特征向量；一般输入则同时含有多个方向的分量。`);
change(13,'转置不引入任何误差放大','正交因子保持欧氏长度，因此用它换坐标不会放大扰动向量的欧氏范数');

before(14,'第二个是三阶矩阵',String.raw`还可以用同一个二阶例子实际构造$R$。取特征值$6,1$对应的单位向量$\vv q_1=(1,2)^{\mathsf T}/\sqrt5$与$\vv q_2=(2,-1)^{\mathsf T}/\sqrt5$。两向量点积为零，且把$A$乘到它们上面分别得到$6\vv q_1$与$\vv q_2$。于是
$$
R=\frac1{\sqrt5}\begin{pmatrix}\sqrt6&2\sqrt6\\2&-1\end{pmatrix},
\qquad
R^{\mathsf T}R=\frac15
\begin{pmatrix}6+4&12-2\\12-2&24+1\end{pmatrix}
=\begin{pmatrix}2&2\\2&5\end{pmatrix}.
$$
若写$\vv x=(x,y)^{\mathsf T}$，这次分解说明二次型等于$\tfrac65(x+2y)^2+\tfrac15(2x-y)^2$。两个平方若同时为零，先从$2x-y=0$得$y=2x$，再代入$x+2y=0$得$x=0$，从而$y=0$。这把“所有非零向量取正值”变成了两个可以直接检查的平方项。`);
line(14,'正定为什么重要？',String.raw`正定能保证带线性项的实二次函数有唯一最小点。要看它怎样起作用，可以把函数写成围绕最小点的配方。`);
line(14,'这个结论在几何上就是',String.raw`正定情形的图像像一个碗。高于最小值的等值面是椭球，最小值所在的等值集合只有一个点。若$A$不定，沿正、负特征值的方向分别走远，二次项会使函数趋于$+\infty$和$-\infty$，所以没有最小值。`);

before(14,'\\noindent\\textbf{动手核对。}',String.raw`三个旋钮模型也可逐一验算。对$f_1=x^2+y^2$，每项都非负，只有$x=y=0$时两项同为零。取代价$1$，等值线是$x^2+y^2=1$，向原点移动会降低代价。对$f_2=x^2$，任意$(0,y)$都让代价为零；当代价为$1$时出现$x=1$和$x=-1$两条线，因为沿$y$方向走不会改变函数值。

对$f_3=x^2-2y$，沿上一模型的最低线取$(0,t)$，代价变成$-2t$。它在$t=0,1,2$时依次为$0,-2,-4$，继续增大$t$还能更低。此时二次项和$f_2$相同，差别是线性项在原本不受惩罚的方向上仍会改变代价。若旋钮只能在$-1\le y\le1$内调节，最低值改在$(0,1)$达到，等于$-2$。图中的无下界结论依赖于允许任意实数调节量。`);

change(15,'零奇异值的个数是$1$','按输入方向补零后的列表有$1$个零');
before(15,'\\section{奇异值与四个基本子空间}',String.raw`用$\vv x=(2,1,0)^{\mathsf T}$亲手走完三步。$V^{\mathsf T}$有三行，逐行与输入取内积，给出输入在右奇异向量基下的三个坐标：
$$
V^{\mathsf T}\vv x
=\begin{pmatrix}4/\sqrt6\\2/\sqrt2\\1/\sqrt3\end{pmatrix}.
$$
$\Sigma$是$2\times3$矩阵，前两个坐标各乘相应的奇异值，第三个坐标没有输出方向，于是
$$
\Sigma V^{\mathsf T}\vv x
=\begin{pmatrix}\sqrt3\,(4/\sqrt6)\\2/\sqrt2\end{pmatrix}
=\begin{pmatrix}4/\sqrt2\\2/\sqrt2\end{pmatrix}.
$$
这两个数还只是左奇异向量基的坐标。再用$U$合成，得到
$$
\frac4{\sqrt2}\vv u_1+\frac2{\sqrt2}\vv u_2
=2\begin{pmatrix}1\\1\end{pmatrix}
 +\begin{pmatrix}1\\-1\end{pmatrix}
=\begin{pmatrix}3\\1\end{pmatrix}.
$$
直接乘原矩阵也得到$(2+1,1+0)^{\mathsf T}$。输入的第三个右基坐标不为零，但它对应的方向$\vv v_3$在$\Nul A$中，所以输出中没有这一项。这样可以看到：先换坐标没有丢掉信息，真正消失的分量是在乘$\Sigma$时被压掉的。`);

before(15,'\\section{低秩近似}',String.raw`\phantomsection\label{sec:spectral_condition}
第12章用近相关的两列说明，输入方向上的某些变化在输出中很难分辨。对列满秩的$A\in\R^{m\times n}$，最大的奇异值$\sigma_1$和最小的奇异值$\sigma_n>0$给出最强和最弱的伸缩。由正交因子保持长度，对任意单位输入有$\sigma_n\le\|A\vv x\|\le\sigma_1$，两个边界在对应的右奇异方向上达到。谱条件数定义为$\kappa_2(A)=\sigma_1/\sigma_n$。比值大，表示有些方向的输出相对难以分辨；它并不说明每个扰动都会产生同样大的影响。

列满秩时，$A^{\mathsf T}A$是正定矩阵，它的特征值正是$\sigma_1^2,\ldots,\sigma_n^2$，也是它的奇异值。因而
$$
\kappa_2(A^{\mathsf T}A)=\frac{\sigma_1^2}{\sigma_n^2}
=\kappa_2(A)^2.
$$
例如$A=\diag(1,1/10)$时，两个方向伸缩量为$1$和$1/10$，比值是$10$。形成$A^{\mathsf T}A=\diag(1,1/100)$后，比值变为$100$。这是第12章说的正规方程会扩大伸缩差距的定量版本。若$A$列秩亏，最弱方向直接被送到零，上述有限比值的前提便失效。`);
change(15,String.raw`\phantomsection\label{sec:spectral_condition}`,String.raw`\phantomsection\label{sec:spectral_condition}`);

before(15,'\\section{伪逆与最小范数解}',String.raw`对前面那个非对角的$2\times3$矩阵，只保留第一个奇异方向。把$\sigma_1\vv u_1\vv v_1^{\mathsf T}$的系数乘开，得到
$$
A_1=\frac12\begin{pmatrix}1&2&1\\1&2&1\end{pmatrix},\qquad
A-A_1=\frac12\begin{pmatrix}1&0&-1\\-1&0&1\end{pmatrix}.
$$
$A_1$的两行相同且非零，所以秩是$1$。残差矩阵有四个非零元素，每个绝对值为$1/2$，故$\|A-A_1\|_F=\sqrt{4(1/2)^2}=1$，与被舍弃的奇异值$\sigma_2=1$一致。这里保留的是方向分量，原表中的两个零位置在近似矩阵里也可以出现非零数。

从输出看，$A_1\vv x$总沿$(1,1)^{\mathsf T}$，两项输出被近似成相同的数。原来的$A$对$\vv x=(1,0,0)^{\mathsf T}$给出$(1,0)^{\mathsf T}$，近似矩阵则给$(1/2,1/2)^{\mathsf T}$。两者的差是$(1/2,-1/2)^{\mathsf T}$，正沿舍弃的方向$(1,-1)^{\mathsf T}$。某个输入的输出误差和整张矩阵的Frobenius误差是不同的量，前者随输入而变，后者汇总所有元素的误差。`);

before(15,'\\section{本章与前面各章的关系}',String.raw`另取$A=\begin{pmatrix}1&1\\0&0\end{pmatrix}$与$\vv b=(2,1)^{\mathsf T}$，看一个残差非零的情形。这里$\vv u_1=(1,0)^{\mathsf T}$，$\vv v_1=(1,1)^{\mathsf T}/\sqrt2$，因为$A\vv v_1=\sqrt2\,\vv u_1$，故$\sigma_1=\sqrt2$。$\vv b$沿$\vv u_1$的系数为$2$，沿垂直方向的系数为$1$。用伪逆只把第一个系数除以$\sqrt2$后乘回$\vv v_1$，得到
$$
\hat{\vv x}=\frac{2}{\sqrt2}\vv v_1=\begin{pmatrix}1\\1\end{pmatrix},\qquad
A\hat{\vv x}=\begin{pmatrix}2\\0\end{pmatrix},\qquad
\vv b-A\hat{\vv x}=\begin{pmatrix}0\\1\end{pmatrix}.
$$
后一项没有进入拟合向量，全部留在了残差中。\cref{fig:pseudoinverse_residual}的左边在输出平面画出这两个分量，右边在系数平面画出所有给同一拟合向量的点。

直接乘$A$可知$A\vv x=(x_1+x_2,0)^{\mathsf T}$，误差平方为$(2-x_1-x_2)^2+1$。只要$x_1+x_2=2$，误差平方就达到最小值$1$。整条系数直线可写成$(1+t,1-t)^{\mathsf T}$，它的长度平方是$(1+t)^2+(1-t)^2=2+2t^2$，只有$t=0$最小。例如$(2,0)^{\mathsf T}$也给同一拟合和残差，但长度为$2$，比伪逆给出的$\sqrt2$更大。

\begin{figure}[H]
    \boxedimage[width=.86\textwidth]{figures/part_03/p3_ch05/pseudoinverse_residual.pdf}
    \caption{输出平面的残差与系数平面的最小范数点分别由正交性确定}
    \label{fig:pseudoinverse_residual}
\end{figure}`);

