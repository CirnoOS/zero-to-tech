Matplotlib 包含多个模块，核心包括 `pyplot`（绘图接口）、`figure`（画布管理）、`axes`（坐标轴和子图管理）、`patches`（形状绘制）、`collections`（批量图形集合）、`text`（文本处理）、`style`（样式管理）等。最常用的是`pyplot`。

matplotlib使python获得类似于matlab的绘图功能

要使图形在展示时很好地嵌入Jupyter中`Out[]`中，需要使用`%matplotlib inline`
```python
import matplotlib.pyplot as plt
%matplotlib inline
```

# 一、绘图基础

## 1.1 绘制图像

```python
fig1 = plt.figure() # 创建新图窗
x = [1, 2, 3, 4, 5] 
y = [1, 8, 27, 64, 125] 
# x和y的长度必须相同
plt.plot(x, y) # plot函数，先描点，再连线

```
要在Jupyter中展现高清svg矢量图，要补充下面的代码
```python
from matplotlib_inline import back_inline
back_inline.set_matplotlib_formats('svg')

```

## 1.2 保存图像

使用`.savefig()`，需要一个r字符串：`r'绝对路径\图形名.后缀`.
可保存图形的格式包括：eps、jpg、pdf、png、ps、svg等，推荐更清晰的svg形式（矢量图）

## 1.3 两种画图方式

一种是matlab方式，另一种是面向对象方式。刚刚的就是matlab方式。二者通常可以相互转换。下面介绍面向对象方式
```python
fig2 = plt.figure()
ax2 = plt.axes() # 创建坐标轴
ax2.plot(x, y)
```
figure是一个窗口，axes是工作区（绘图的地方）

## 1.4 图窗与坐标轴

figure一般会以窗口形式弹出，加入了那个代码以后就能嵌入到Jupyter的`Out`中，就不会弹出窗口。但是仍要创建figure。

axes是一个矩形，下方是x轴与刻度，左侧是y轴与刻度

# 二、多图形的绘制

Jupyter一个figure只在一个代码块中生效。

## 2.1 绘制多线条

```python
# matlab方式
fig1 = plt.figure()
plt.plot(x, y1)
plt.plot(x, y2)
plt.plot(x, y3)
```

```python
# 面向对象方式
fig2 = plt.figure()
ax2 = plt.axes()
ax2.plot(x, y1)
ax2.plot(x, y2)
ax2.plot(x, y3)
```

## 2.2 绘制多子图

```python
# matlab方式
plt.subplot(3, 1, 1), plt.plot(x, y1) # 表示接下来子图排列呈3*1排列，此子图为第1个
plt.subplot(3, 1, 2), plt.plot(x, y2) # 表示第2个子图
plt.subplot(3, 1, 3), plt.plot(x, y3)
```

```python
# 面向对象方式
fig2, ax2 = plt.subplots(3) # 默认参数为1
ax2[0].plot(x, y1)
ax2[1].plot(x, y2)
ax2[2].plot(x, y3)
```
# 三、图标类型 

## 3.1 图表类型

plt提供5类基本图表：二维图、网格图、统计图、轮廓图、三维图。详见官网。

### 1）二维图 

需要两个向量。种类包括：
线形图（plot)、散点图（scatter）、条形图（bar）、杆图（stem）、阶梯图（step）、误差图（fill_between）、堆叠图（stackplot）。
线形图可以代替所有其他二维图。

下面演示plot
```python 
# 设置线条颜色
plt.plot(x, y1, color='#7CB5EC') # matlab方式
ax2.plot(x, y1, color='#7CB5EC') # 面向对象方式同理 

# 设置线条风格
plt.plot(x, y1, linestyle='-') 

# 设置线条粗细
plt.plot(x, y1, linewidth=0.5)

# 设置标记
plt.plot(x, y1, marker='.')
```

### 2）网格图

需要一个矩阵。种类包括：
图像展示（imshow）、等高线（contour）、填充等高线（contourf）。

下面演示imshow
```python
import numpy as np
x = np.linspace(0, 10, 100)
I = np.sin(x)*np.cos(x).reshape(-1, 1)

fig1 = plt.figure()
plt.imshow(I)

# 配置颜色条
plt.colorbar()
```

### 3）统计图

种类包括：
直方图（hist）、箱型图（boxplot）、二维直方图（his2d）、饼图（pie）

下面演示直方图
```python
data = np.random.randn(10000)
fig1 = plt.figure()
plt.hist(data)

# 区间个数（默认为10）
plt.hist(data, bins=30)

# 透明度
plt.hist(alpha=0.5)

# 图表类型
plt.hist(data, histtype='stepfilled') # 此处这个柱子之间没有空隙

# 直方图颜色
plt.hist(data, color='#A0B0C0)

# 边缘颜色
plt.hist(data, edgecolor='#FFFFFF')

```

# 四、图窗属性

## 4.1 坐标轴上下限

```python
# lim法
plt.xlim(1,5) # x轴的刻度范围为1-5
plt.ylim(1,10)
ax2.set_xlim(1,5) # 面向对象方式
ax2.set_ylim(1,10)

# axis法
plt.axis([1,5,1,125]) # 表示x轴为1-5，y轴1-125
ax2.axis([1,5,1,125])
plt.axis('equal') # 实现等长

```

## 4.2 标题与轴名称

```python
# 设置标题
plt.title('Hello')
plt.xlable('x-axis')
plt.ylable('y-axis')

# 面向对象方式要在这些方法名前面加上set_

# 面向对象特有的：
ax2.set(xlim=(1,5), ylim=(1,10), title='hello', xlable='x', ylable='y')

```

## 4.3 图例

网格图的图例就是颜色条（colorbar）。

```python
# 创建图例(默认在左上角)
plt.plot(x, y1, lable='y=x')
plt.legend()
ax2.legend()
# 取消图例只需要取消对应的lable参数即可

# 替代方案
plt.plot(x, y1)
plt.plot(x, y2)
plt.legend(['y=x', 'y=0'])

# 其他参数
# loc表示图例位置，可选upper,center,lower之一，left,center,right之一
plt.legend(loc='upper right')
plt.legend(loc='best') # 特殊的，自带的一个类型

# frameon表示图例边框
plt.legend(frameon=False) # 去边框

# ncol表示列数，默认为1
plt.legend(ncol=2)
```

## 4.4 网格

```python
plt.grid()

plt.grid(color='#000000', linestyle='--') # 与plot的一样
```