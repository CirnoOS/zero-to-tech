# 一、对象的创建

导入pandas时，常指定别名pd。
pandas对象在numpy数组基础上给予其行列标签。
pandas中，数组的特性仍在，pandas的数据以numpy数组的方式存储。
numpy和pandas的关系：Numpy是底层的数值计算引擎，pandas是数据操作工具。
numpy的核心是n维数组，而pandas的核心是一维和二维数组。
```python
import pandas as pd
```

## 1.1 一维对象创建

```python
# 字典创建法
dict_v = {'a':0, 'b':0.25, 'c':0.5, 'd':0.75, 'e':1}
sr = pd.Series(dict_v)
# series 对象如下：
# print(sr)
# a  0.00
# b  0.25
# c  0.50
# d  0.75
# e  1.00
# dtype: float64

# 数组创建法
v = [0, 0.25, 0.5, 0.75, 1] # 值可以是列表list，数组array以及张亮tensor
k = ['a', 'b', 'c', 'd', 'e'] # 默认为从0开始的顺序数字
sr.Series(v, index=k)
```

## 1.2 一维对象的属性

```python
sr.values # 一个numpy数组，包含所有值
sr.index # 一个index对象，包含所有索引 
```

## 1.3 二维对象的创建

二维对象不仅有行标签`index`，还有列标签`columns`
使用字典创建，必须基于多个Series对象，把每一个Series对象一列一列拼接
Series对象的键是index，延展方向是竖直的
DataFrame对象的键是columns， 延展方向是水平的
```python
# 字典创建
v1 = [53, 64, 72, 82]
i = ['1号', '2号', '3号', '4号']
sr1 = pd.Series(v1, index=i)

v2 = ['女', '男', '男', '女']
i = ['1号', '2号', '3号', '4号']
sr2 = pd.Series(v2, index=i)

df = pd.DataFrame({'年龄':sr1, '性别': sr2}) # 传入一个字典，键是列标签，值是行标签
#     年龄 性别
# 1号  53  女
# 2号  64  男
# 3号  72  男
# 4号  82  女
# 如果sr1和sr2的index不完全一致，df对象就取它们的并集，这样就产生了缺失值，用NaN代替
#       年龄   性别
# 1号  53.0  NaN
# 2号  64.0  NaN
# 3号  72.0  NaN
# 4号  82.0  NaN
# 5号   NaN    女
# 6号   NaN    男
# 7号   NaN    男
# 8号   NaN    女

# 数组创建法
v = np.array([[53, '女'], [64, '男'], [72, '男'], [82, '女']]) # 值矩阵
i = ['1号', '2号', '3号', '4号']
c = ['年龄', '性别']
df = pd.Dataframe(v, index=i, columns=c) # 省略后两个标签默认从0开始
```

对于混合类型的二维列表，numpy数组自动统一类型，比如这里会把数字类型自动转化为字符串类型，所以对于上面的v，如果查看其类型就是`dtype='<U11>'`，也就是字符串型数组

实际上，此处使用普通的二维列表来作为值矩阵也是完全可以的，这时候就不会被数字列就不会转化为字符串了
## 1.4 二维对象的属性

```python
df.values # 一个array对象，为值矩阵
# 当值矩阵的原始数据是混合类型的list对象时，这个array的dtype为object混合数组
# 当原始数据为array对象时，这个array的dtype就是原始数据array的类型

df.index # Index对象
df.columns # Index对象

# 如果df.values是object类型的array,就不能直接提取数字，还需要转化为int才行
# 比如值矩阵的第一列为int类型，但第二列为str类型，那直接df.values[:, 0]仍不是整数数组，还需要.astype(int)才行
```

数组只能容纳一种类型，所以需要`.astype()`来转换类型。但对象不用，对象的每一列是单独存储的，所以打印`value`时第一列仍显示的是`int`类型。当数组中存在不同的类型，整个数组的`dtype`就变成`object`，此时，数组里存的既不是整数也不是字符串，而是指向python对象的指针（底层上是指针，但是已经封装好了，当获取该指针时自动解引用， 事实上，这正是引用，`dtype=object`的数组就是引用数组，存的都是引用）

# 二、对象索引

pandas的索引分为显示索引和隐式索引，显示索引就是前面说的标签，隐式索引是数组本身自带的从0开始的索引。
当显式索引也为整数时，无法区分显式索引和隐式索引，于是就有了索引器loc(显式)和iloc(隐式)

## 2.1 一维对象的索引

```python
# 普通索引
sr['3号']
sr[2]
# 花式索引
sr[['1号', '3号']]
sr[[0, 2]]

# 修改元素
sr['3号'] = 100
sr[2] = 100

# 使用索引器
sr.loc['3号']
sr.iloc[2]

# 访问切片
sr['1号':'3号'] 
sr[0:4] # 注意，显式索引的切片是完全闭区间，而隐式索引和numpy一样

```
和Numpy一样，切片仅是视图而不是拷贝，所以会改变原对象。视图是对原数据的引用。需要拷贝则使用`.copy()`。

## 2.2 二维对象的索引

二维对象中，索引器是不能去掉的，否则会报错。
```python
df.loc['1号', '年龄']
df.iloc[0， 0]

# 花式索引
df.loc[ ['1号', '3号'] , ['性别', '年龄'] ] # 这个不是一一对应，而是选取完整的行列相交元素
df.iloc[ [0, 2] , [1, 0] ]

# 切片
df.loc['1号':'3号', '年龄'] # 同理，此处显式切片也是闭区间
```
pandas里二维数组的花式索引输出一个矩阵，也就是行和列不再进行一一配对，而是取了所有组合，也就是左边标的行和右边标的列的全部内容都进行配对输出。

特殊的，有一个提取行的简便写法：`df.loc['3号']`，原理是省略了后面的冒号

# 三、对象的变形

## 3.1 对象的转置

```python
df.T # 返回转置
```

## 3.2 对象的翻转

```python
# 左右翻转
df = df.iloc[:, ::-1] # 让列翻转

# 上下翻转
df = df.iloc[::-1, :]
```

# 3.3 对象的重塑

```python
df['牌照'] = sr3 # 类似于字典，会在二维矩阵的末尾加上一列
```
注意，虽然`df`类似于二维数组，但是还是可以把它看场由Series横向并置形成的Series，此时`df`就是Series，键就是各个元素Series的标签，此时也不用加`.loc`。因此提取`df`的列还有一种简便写法：`df['年龄']`.这个的原理就不是省略冒号了，而是把`df`当成Series看。

## 3.4 对象的拼接

### 1). 一维对象的合并

```python
pd.concat([sr1, sr2])
```
注意，pd的Series不再具有集合和字典不可重复键的特性，通过这样合并可以得到两个相同的键。可以对`Index`对象调用`.is_unique()`检查是否有重复。


### 2). 一维对象和二维对象的合并

也就是给二维对象加上一列或者一行。

```python
# 加一列
df['牌照'] = [1, 2, 3]

# 加一行
df.loc['4号'] = [40, '女', 4]
``` 

### 3). 二维对象的合并

```python
# 按列合并（横向合并，增加特征）
df = pd.concat([df1, df2], axis=1)

# 按行合并（竖向合并，增加个体）
df = pd.concat([df, df3])
```

# 四、对象的运算

## 4.1 对象与系数的运算

```python
# 一维对象
sr + 10
sr * 10
sr ** 2 # 对每个对象都进行一遍运算

# 二维对象
df['年龄'] = df['年龄'] + 10

```
注意，虽然`df.values`是一个numpy数组且由于混合类型导致整体以object类型存在，但单独提取`df`中的一列时，提取的是pandas对象的一个Series列，pandas对象每列单独存储，所以按列提取而不是从`pd.values`中提取并不会导致类型为`object`。

## 4.2 对象与对象的运算

必须保证都是数字型对象，对象的维度可以不同，缺少的用NaN来代替

### 1). 一维对象的运算

```python
sr1 + sr2
sr1 * sr2 
# 都是逐元素对应进行运算
```

### 2). 二维对象的运算

```python
df1['年龄']  + df2['牌照']

(df['年龄'] > 60) & (df['年龄'] < 80) # 返回一个df对象，但值为布尔型数组 

# 利用布尔型数组进行筛选
df['年龄'][df['年龄'] > 60] # 筛选年龄列中大于60的行
df[df['年龄'] > 60] # 筛选整个二维对象中年龄大于60的行
```

# 五、对象的缺失值

## 5.1 发现缺失值

原生py的None会自动转换为NaN

```python
sr.isnull() # 返回布尔型一维数组

df.isnull # 返回布尔型二维数组
~df.isnull # 取反
```

## 5.2 剔除缺失值

```python
# 一维对象
sr.dropna()

# 二维对象
df.dropna() # 剔除有NaN的行，结果在返回值中
df.dropna(axis=1) # 剔除有NaN的列

df.dropna(how='all') # 只剔除全部是NaN的
```

## 5.3 填充缺失值

结果在返回值
```python
sr.fillna(0) # 用0来填充
sr.fillna(method='ffill') # 用前一个值来填充，表示forward fill
sr.fillna(method='bfill') # back fill

df.fillna(0) 
df.fillna(method='ffill') # 按列方向
df.fillna(method='bfill')
```
**新写法**：`ffill, bfill`


# 六、导入Excel文件

读取Excel文件要把文件从xlsx格式转化为csv格式。
把csv文件放入工程文件夹中

## 6.3 导入Excel信息

```python
df = pd.read_csv('Data.csv', endcoding='utf-8', index_col=0) 
# 使用.head()读取前几行，默认为5
df.head()
```

# 七、数据分析

## 7.1 聚合方法

Numpy的所有聚合函数对Pandas对象均适用。且还将这些函数增加了Pandas对象的方法版本。
```python
df.max()
df.min()
df.mean()
df.std()
df.sum()
# 可以设置axis=1指定计算每一行的数据最大值，均值等。
```
这些方法都自动忽略缺失值，比Numpy版本的更安全。

## 7.2 描述方法

```python
df.describe()
# 直接查看所有聚合函数的信息，自动去除非数字列，返回二维数组对象
```

## 7.3 数据透视

