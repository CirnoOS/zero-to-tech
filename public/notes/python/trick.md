# 1. 使用`input().split()`可以实现同时接受多个输入，同时利用打包和解包的特性：

```python
str1, str2 = input().split()
```

就能实现类似于C中的`scan(”%d, %d”, &num1, num2)`

但要注意这样接受到的还是字符串，想要整型则还需手动转换：

```python
a, b = [int(i) for i in input().split()]
```

# 2. 想要实现小数向上取整，可以结合使用//运算符和负数（注意还要把符号复原）：
```python
s, v = [int(i) for i in s]
t = -(s // -v) + 10 
```

# 3. 判断两个条件只有一个为真（异或）可以用直接比较两个条件的表达式值是否相等：
    
```python
if (condition_1 != condition_2):
	print(1, end=' ') #找出并利用这种情况的特殊之处
```
    
# 4. 对于像字符串，元组这种不可变序列，想要改变的办法有：
    
1. 对字符串操作后拷贝成一份副本，例如字符串的`replace()`方法;
2. 转化为可变序列（列表）再转化，最后用`join()`连接起来（ `“string”.join(iterable)`）;
3. 遍历字符串的字符，操作每个字符并逐一打印出来，注意为了达到打印一个字符串的效果要指定`print(end='')`;
# 5. 可以利用字典模拟无限长数组（类似于vector）
```python
cache = {0:1, 1:1, 2:2, 3:4, 4:8}
#空间换时间
```
# 6. 读取输入高效方法：
使用`sys.stdin.readline().strip()`，效果与input()一样，但效率更高。当一次性读取的数据量超过$10^5$时需要用`sys`模块来读取输入。

python快读模板：
1. 基础快读模板（适合较小数据）
```python
import sys

def input():
    return sys.stdin.readline().rstrip()

n, m = map(int, input().split())
arr = [list(map(int, input().split())) for _ in range(n)]
```
读字符串的话就不用`map`。

2. 大量整数读入
```python
import sys

data = sys.stdin.buffer.read().split()
it = iter(data)

n = int(next(it))
m = int(next(it))

arr = []
for _ in range(n):
    row = [int(next(it)) for _ in range(m)]
    arr.append(row)
```
以二进制格式（`.buffer`）一次性读入所有数据(`.read()`）,分割其中的空白字符（`.split()`），包括换行符，得到一个`bytes`对象数组，先转为迭代器（`iter()`），然后按需输出元素（`next()`），此时得到的还是`bytes`对象，还要按需转化，整数用`int`转化，字符串用`bytes.decode()`转化。

**对比**：节省了系统调用（`sys.stdin.readline()`）的n次，节省了n次调用去掉空白（`.strip()`），从`bytes`->`str`->`int`变为直接`bytes->int`。

# 7. `gcd`模板

```python
def gcd(x, y):
	while y:
		x, y = y, x % y
	return x
```

# 8.  向上取整的技巧

$(a+b-1)//b$等价于$ceil(a/b)$

# 9. 模运算

![[Pasted image 20260514173432.png]]

除法还可以用乘逆元的方式。
求逆元需要用到[费马小定理 & 欧拉定理 - OI Wiki](https://oi-wiki.org/math/number-theory/fermat/)

