# 内置函数
- `print()`
    - sep参数表示多个参数之间的分隔符，默认为空格，但使用加号不会有sep分割
- `input()`
    - 将所有输入视为一个字符串并返回一个字符串

# `math`库

`math` 是 Python 的标准库之一，提供了许多数学函数和常量，主要用于浮点数数学运算。

## 1. 数学常量

```python
import math

# 常用常量
print(math.pi)      # 圆周率 π ≈ 3.141592653589793
print(math.e)       # 自然常数 e ≈ 2.718281828459045
print(math.tau)     # 2π ≈ 6.283185307179586
print(math.inf)     # 正无穷大
print(math.nan)     # 非数值 (Not a Number)
```
- `math.inf`可以定义一个无穷，在前面加上一个负号则是负无穷。python还内置了一个定义无穷的办法，就是`float('inf')`，这与`math`模块中的是一样的。

## 2. 数值运算函数

```python
# 取整函数

# 向上取整
print(math.ceil(3.2))   # 4
print(math.ceil(-3.2))  # -3

# 向下取整
print(math.floor(3.8))  # 3
print(math.floor(-3.8)) # -4

# 截断小数部分
print(math.trunc(3.7))  # 3
print(math.trunc(-3.7)) # -3
```
``
```python
# 其他数值函数

# 绝对值
print(math.fabs(-5))     # 5.0 (返回浮点数)

# 阶乘
print(math.factorial(5)) # 120

# 最大公约数
print(math.gcd(12, 18))  # 6

# 取模运算（浮点数）
print(math.fmod(7, 3))   # 1.0

# 判断是否有限
print(math.isfinite(10))     # True
print(math.isfinite(float('inf')))  # False
```

## 3. 指数和对数函数

```python
# 幂函数
print(math.pow(2, 3))     # 8.0
print(math.sqrt(16))      # 4.0

# 指数函数
print(math.exp(2))        # e^2 ≈ 7.389

# 对数函数
print(math.log(100))      # 自然对数 ln(100) ≈ 4.605
print(math.log(100, 10))  # 以10为底的对数 ≈ 2.0
print(math.log10(100))    # 以10为底的对数 ≈ 2.0
print(math.log2(8))       # 以2为底的对数 ≈ 3.0
```

## 4. 三角函数

```python
# 角度需转换为弧度
angle_deg = 30
angle_rad = math.radians(angle_deg)  # 角度转弧度

# 正弦、余弦、正切(注意，使用的是弧度制)
print(math.sin(angle_rad))    # 0.5
print(math.cos(angle_rad))    # 0.866
print(math.tan(angle_rad))    # 0.577

# 反三角函数
print(math.asin(0.5))         # 0.5236 rad ≈ 30°
print(math.degrees(0.5236))   # 弧度转角度 ≈ 30°
```

## 5. 双曲函数

```python
print(math.sinh(1))    # 双曲正弦
print(math.cosh(1))    # 双曲余弦
print(math.tanh(1))    # 双曲正切
```

## 6. 特殊函数

```python
# 误差函数
print(math.erf(1))     # 误差函数
print(math.erfc(1))    # 互补误差函数

# 伽马函数
print(math.gamma(5))   # 24.0 (相当于 4!)
```

## 7. 其他函数

```python
# 检查两个浮点数是否接近
print(math.isclose(0.1 + 0.2, 0.3))  # True

# 处理特殊值
print(math.isinf(float('inf')))      # True
print(math.isnan(float('nan')))      # True,判断是否为NaN(也就是非数值)的函数

# 组合函数：hypot 计算直角三角形斜边长
print(math.hypot(3, 4))              # 5.0
```

**注意**
- `math`库用于处理浮点数，复数使用`cmath`库
- 超出定义域的函数会抛出`ValueError`异常

# `bisect`库 
- 提供封装好的二分查找和二分插入函数

**注意**：只对有序集合有效

```python
bisect.bisect_left(a, x, lo=0, hi=len(a))   # 返回大于等于x的第一个元素的下标
bisect.bisect_right(a, x, lo=0, hi=len(a))  # 返回大于x的第一个元素的下标
bisect.bisect = bisect_right  # bisect 是 bisect_right 的别名

#默认升序
#当x比最后一个元素更大时，返回值为len(a)
```

```python
# 插入函数（实际插入元素）
bisect.insort_left(a, x, lo=0, hi=len(a))   # 在左边插入
bisect.insort_right(a, x, lo=0, hi=len(a))  # 在右边插入
bisect.insort = insort_right  # insort 是 insort_right 的别名

#当a中已经存在x时，left插入到所有x的最左边，right插入到最右边
#当a中没有x时，二者没有区别
```

# `heapq`模块
- `heapq` 是 Python 内置的**堆队列算法模块**（通常称为优先队列算法）。它提供了基于**二叉堆**（binary heap）的高效数据结构实现，能够快速获取最小元素（最小堆）。

	```python
	import heapq
	
	# 创建列表（将作为堆使用）
	data = [3, 1, 4, 1, 5, 9, 2, 6]
	
	# 将列表原地转换为堆（O(n)时间复杂度）
	heapq.heapify(data)
	print(data)  # [1, 1, 2, 3, 5, 9, 4, 6]
	
	# 压入元素
	heapq.heappush(data, 0)
	print(data)  # [0, 1, 1, 3, 5, 9, 4, 6, 2]
	
	# 弹出最小元素
	min_val = heapq.heappop(data)
	print(min_val)  # 0
	print(data)    # [1, 1, 2, 3, 5, 9, 4, 6]
	
	# 查看最小元素（不弹出）
	print(data[0])  # 1
	
	# heappushpop：先压入再弹出（比分别调用更高效）
	val = heapq.heappushpop(data, 0.5)
	print(val)  # 0.5
	
	# heapreplace：先弹出再压入（保持堆大小不变）
	val = heapq.heapreplace(data, 10)
	print(val)  # 弹出当前最小值，然后压入10
	
	# nlargest/nsmallest：获取最大/最小的n个元素
	largest_3 = heapq.nlargest(3, data)   # [10, 9, 6]
	smallest_3 = heapq.nsmallest(3, data) # [1, 1, 2]
	
	# 使用heapq.merge合并多个有序序列
	seq1 = [1, 3, 5, 7]
	seq2 = [2, 4, 6, 8]
	seq3 = [0, 9, 10]
	```


	堆和排序是不一样。堆并非完全有序，只是保证了堆性质。堆的第一个元素一定是最小的
	
- 实现最大堆可以通过存储相反数或反转魔法方法`__lt__()`来实现。
-  **一个重要的概念：将列表 `heapify()` 后，只有使用 `heapify()`的专用方法操作，堆性质才会自动维护；如果直接修改列表，堆性质会被破坏。**
    
- 通过堆列表来实现优先队列：配合元组
    
    ```python
    # 常用于Dijkstra算法、任务调度等
    tasks = []
    heapq.heappush(tasks, (2, '任务A'))  # (优先级, 任务)
    heapq.heappush(tasks, (1, '任务B'))
    heapq.heappush(tasks, (3, '任务C'))
    
    while tasks:
        priority, task = heapq.heappop(tasks)
        print(f"执行任务: {task} (优先级: {priority})")
    ```
    
- 当向堆中添加的元素不是数字（直接比较大小）或字符串（比较字典序）时：
    
    1. 若为元组，则比较第一个元素，相同则比较第二个，类似于字符串的比较方法
        
        ```python
        import heapq
        
        # 元组堆 - 按第一个元素排序，相同则比较第二个，依此类推
        data = [(3, 'C'), (1, 'A'), (2, 'B'), (1, 'B'), (2, 'A')]
        heapq.heapify(data)
        
        print("元组堆:")
        while data:
            print(heapq.heappop(data))
        # 输出：
        # (1, 'A')   # 第1个元素最小
        # (1, 'B')   # 第1个元素相同，比较第2个：'A' < 'B'
        # (2, 'A')   # 第1个元素为2
        # (2, 'B')   # 第1个元素相同，比较第2个：'A' < 'B'
        # (3, 'C')
        ```
        
    2. 若为列表，与元组相同
        
        ```python
        # 列表也类似
        data = [[3, 1], [1, 5], [1, 2], [2, 0]]
        heapq.heapify(data)
        
        print("\\n列表堆:")
        while data:
            print(heapq.heappop(data))
        # 输出：
        # [1, 2]  # [1, 2] vs [1, 5]：比较第二个元素 2 < 5
        # [1, 5]
        # [2, 0]
        # [3, 1]
        ```
        
    3. 自定义对象一般不能直接比较大小，但可以通过重载魔法方法`__lt__()`
        
```python
# 默认情况下，自定义对象不能直接比较
class Task:
	def __init__(self, priority, name):
		self.priority = priority
		self.name = name
	
	def __repr__(self):
		return f"Task({self.priority}, '{self.name}')"

try:
	tasks = [Task(3, '低'), Task(1, '高')]
	heapq.heapify(tasks)  # ❌ 报错：TypeError
except TypeError as e:
	print(f"错误: {e}")
```

# `array`模块
- `array` 模块是 Python 标准库中的一个模块，它提供了一种**高效的数组类型**，用于存储同类型数据。与列表（list）相比，`array.array` 在存储大量数值型数据时更加节省内存。
- 特点：
    ### **1. 类型统一**
    - 数组中的所有元素必须是**相同类型**
    - 通过类型代码（typecode）指定存储的数据类型
    ### **2. 内存高效**
    - 直接存储 C 语言风格的原始数据，而不是 Python 对象
    - 比列表占用更少的内存
    ### **3. 性能优势**
    - 对于数值计算，某些操作比列表更快
    - 支持二进制文件的快速读写
- 存储类别:

| 类型代码 | C类型            | Python类型 | 字节数 |
| ---- | -------------- | -------- | --- |
| 'b'  | signed char    | int      | 1   |
| 'B'  | unsigned char  | int      | 1   |
| 'h'  | signed short   | int      | 2   |
| 'H'  | unsigned short | int      | 2   |
| 'i'  | signed int     | int      | 4   |
| 'I'  | unsigned int   | int      | 4   |
| 'l'  | signed long    | int      | 4   |
| 'f'  | float          | float    | 4   |
| 'd'  | double         | float    | 8   |

- 操作：
    
```python
import array

# 创建整型数组
arr_int = array.array('i', [1, 2, 3, 4, 5])

# 创建浮点型数组
arr_float = array.array('f', [1.0, 2.5, 3.7])

# 创建双精度浮点数组
arr_double = array.array('d', [1.0, 2.5, 3.7])

arr = array.array('i', [1, 2, 3, 4, 5])

# 访问元素
print(arr[0])      # 1
print(arr[-1])     # 5

# 修改元素
arr[0] = 10

# 添加元素
arr.append(6)
arr.extend([7, 8, 9])

# 删除元素
arr.pop()          # 删除并返回最后一个元素
arr.remove(3)      # 删除第一个值为 3 的元素

# 切片
print(arr[1:4])    # array('i', [2, 3, 4])
```

- 数组比列表的灵活度要低，但内存效率更高，当存储数量级为百万以上同类型数据时使用。

# `queue`模块

- `queue` 模块提供三种队列：普通队列（FIFO)，栈（LIFO)，优先队列。
- 构造函数：
```python
# 1.Queue(FIFO)
queue.Queue(maxsize=0)

# 2.LifoQueue(LIFO)也就是栈(Stack)
queue.LifoQueue(maxsize=0)

# 3.PriorityQueue - 优先级队列
queue.PriorityQueue(maxsize=0)

```


`maxsize`: 队列最大容量，0或负数为无限队列
- 通用操作
```python
# 1.qsize() - 返回队列当前大小
q = queue.Queue()
q.put('A')
q.put('B')
print(q.qsize())  # 输出: 2

# 2.empty() - 检查队列是否为空
q = queue.Queue()
print(q.empty())  # 输出: True
q.put('item')
print(q.empty())  # 输出: False

# 3.full() - 检查队列是否已满
q = queue.Queue(maxsize=2)
q.put('A')
q.put('B')
print(q.full())   # 输出: True

# 4.put(item, block=True, timeout=None) - 放入元素
q = queue.Queue(maxsize=2)

# 阻塞模式（默认）
q.put('A')           # 立即放入
q.put('B')           # 立即放入
# q.put('C')         # 队列已满，会阻塞等待直到有空位

# 带超时的阻塞模式
try:
	q.put('C', block=True, timeout=1.0)  # 最多等待1秒
except queue.Full:
	print("队列已满，超时")

# 非阻塞模式
q.put('A')
q.put('B')
try:
	q.put('C', block=False)  # 立即返回，如果队列满则抛出异常
except queue.Full:
	print("队列已满，无法放入")
# 5.get(block=True, timeout=None) - 获取元素

```

```python
# 优先队列特殊：
import queue

pq = queue.PriorityQueue()

# 放入带优先级的元素（优先级数字越小优先级越高）
pq.put((2, '中级任务'))     # 优先级为2
pq.put((1, '高级任务'))     # 优先级为1，最先被取出
pq.put((3, '低级任务'))     # 优先级为3
pq.put((1, '另一个高级任务'))  # 同样是优先级1

# 获取元素（按优先级顺序）
while not pq.empty():
	priority, task = pq.get()
	print(f'优先级 {priority}: {task}')
# 输出顺序:
# 优先级 1: 高级任务
# 优先级 1: 另一个高级任务
# 优先级 2: 中级任务
# 优先级 3: 低级任务
```
    
- **注意**：Python为了保证线程安全，`queue` 模块没有提供查看顶端元素而不移除的方法，也就是没有`peek()` 。因此如果需要访问不移除就要用列表自定义数据结构。

# `collections`库

## `nametuple`类
- `namedtuple` 是 Python 标准库 `collections` 模块中的一个工厂函数，用于创建**具有命名字段的轻量级元组子类**。它结合了元组的不可变性和类的可读性。
    
- 特点：
    
    1. **不可变性**：像元组一样，创建后不能修改
    2. **命名字段**：可以通过名称访问元素，提高代码可读性
    3. **内存高效**：与普通类相比，占用更少内存
    4. **支持所有元组操作**：拆包、索引、迭代等
    5. 创建的类都只有属性没有复杂的方法，所以效果类似于c的结构体
- 初始化函数:
    
    `collections.namedtuple(typename, field_names, *, rename=False, defaults=None, module=None)` 一般只使用前两个参数即可。
    
    namedtuple()函数用于创建一个类，类名为第一个参数`typename`（传入一个字符串），类的属性为第二个参数`fields_names`（传入一个字符串列表、空格分隔的字符串或逗号分隔的字符串）
    
    （注意它们都是字符串格式传入的）
    
    ```python
    # 方式一（最常用）
    Person = namedtuple('Person', ['name', 'age', 'gender'])
    
    # 方式二
    Person = namedtuple('Person', 'name age gender')
    
    # 方式三
    Person = namedtuple('Person', 'name, age, gender')
    ```
    
    ```python
    # 有效的字段名
    Valid = namedtuple('Valid', ['name', 'age', 'score_1', '_private'])
    
    # 无效的字段名会导致错误（除非使用 rename=True）
    try:
        Invalid = namedtuple('Invalid', ['class', 'def', '123'])
    except ValueError as e:
        print(e)  # 会报错
    
    ```
    
    ## **`rename` - 重命名无效字段**
    
    **布尔值**，默认为 `False`。
    
    当字段名无效时（Python关键字、重复、非标识符），自动重命名它们。
    
    ```python
    # 自动重命名无效字段
    Student = namedtuple('Student', ['name', 'class', 'def', 'age', 'age'], rename=True)
    print(Student._fields)
    # 输出：('name', '_1', '_2', 'age', '_3')
    # class → _1 (因为是关键字)
    # def → _2 (因为是关键字)  
    # age → age (正常)
    # 第二个age → _3 (因为是重复字段)
    ```
    
    ## **`defaults` - 默认值**
    
    **可迭代对象**，为字段提供默认值（Python 3.7+）。（默认值从右往左应用）
    
    ```python
    # 后两个字段有默认值
    Person = namedtuple('Person', ['name', 'age', 'gender'], defaults=[0, 'unknown'])
    
    p1 = Person('Alice')  # Person(name='Alice', age=0, gender='unknown')
    p2 = Person('Bob', 25)  # Person(name='Bob', age=25, gender='unknown')
    p3 = Person('Charlie', 30, 'male')  # Person(name='Charlie', age=30, gender='male')
    ```
    
- 访问数据：
    
    ```python
    # 通过属性访问
    print(p1.name)    # Alice
    print(p1.age)     # 30
    print(p1.gender)  # female
    
    # 通过索引访问（仍然是元组）
    print(p1[0])      # Alice
    print(p1[1])      # 30
    
    # 拆包
    name, age, gender = p1
    print(name, age, gender)  # Alice 30 female
    
    # 也就是说nametuple实例对象既是元组也是对象，支持元组的一切操作和对象的属性访问
    ```
    
- 常用方法：
    
    ```python
    # _asdict() - 转换为有序字典
    p = Point(10, 20)
    print(p._asdict())  # {'x': 10, 'y': 20}
    
    # _replace() - 创建新实例（修改部分字段）
    p1 = Point(10, 20)
    p2 = p1._replace(x=100)  # 创建新实例 Point(100, 20)
    # 注意：由于元组不可变，所以必须通过这种方式来修改部分字段，而且不是在原对象上进行的修改，而是返回一个修改后的对象
    
    # _fields - 查看字段名
    print(Point._fields)  # ('x', 'y')
    
    # _make() - 从可迭代对象创建实例
    data = [5, 15]
    p = Point._make(data)  # Point(x=5, y=15)
    
    # 等价于
    p = Point(*data)
    
    # 转化为普通元组
    person_tuple = tuple(p1)
    print(person_tuple)  # ('Alice', 30, 'female')
    ```
    
    这里需要说明一点，虽然这些方法以下划线开头，但是是特例，官方文档明确说明这是公开API，设计成这样是为了避免与用户输入的字段名称相同从而冲突。

## `Counter`类

- `Counter` 是 Python `collections` 模块中的一个类，专门用于计数可哈希对象的出现次数。它是一个字典的子类，提供了强大的计数功能。
    
- 初始化方法：
    
    ```python
    # 初始化一个计数器
    
    # 从列表
    Counter(['red', 'blue', 'red', 'green', 'blue', 'blue'])
    
    # 从字典
    Counter({'red': 2, 'blue': 3})
    
    # 从关键字参数
    Counter(cats=4, dogs=8)
    
    # 从可迭代对象
    Counter(i for i in range(10) if i % 2 == 0)
    
    # 也可以从字符串创建
    counter2 = Counter('abracadabra')
    print(counter2)  # Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1})
    
    ```
    
- 使用方法：
    
    ```python
    # 1.访问计数
    c = Counter(['apple', 'banana', 'apple', 'orange'])
    print(c['apple'])    # 2
    print(c['banana'])   # 1
    print(c['grape'])    # 0 (不存在的键返回0，不会报错)
    
    # 2.更新计数
    c = Counter(['apple', 'banana'])
    c.update(['apple', 'orange', 'apple'])
    print(c)  # Counter({'apple': 3, 'banana': 1, 'orange': 1})
    
    # 3.常用方法
    c = Counter('abracadabra')
    
    # elements() - 返回一个迭代器，每个元素重复其计数次数
    print(list(c.elements()))  # ['a', 'a', 'a', 'a', 'a', 'b', 'b', 'r', 'r', 'c', 'd']
    
    # most_common(n) - 返回最常见的n个元素及其计数
    print(c.most_common(3))  # [('a', 5), ('b', 2), ('r', 2)]
    
    # subtract() - 从计数中减去
    c.subtract({'a': 3, 'b': 1})
    print(c)  # Counter({'a': 2, 'r': 2, 'b': 1, 'c': 1, 'd': 1})
    
    # 4.数学运算
    c1 = Counter(a=3, b=1)
    c2 = Counter(a=1, b=2)
    
    # 加法
    print(c1 + c2)  # Counter({'a': 4, 'b': 3})
    
    # 减法（只保留正数计数）
    print(c1 - c2)  # Counter({'a': 2})
    
    # 交集（取最小值）
    print(c1 & c2)  # Counter({'a': 1, 'b': 1})
    
    # 并集（取最大值）
    print(c1 | c2)  # Counter({'a': 3, 'b': 2})
    ```
    
- 注意：数学运算的加减并集交集是只有`counter`字典才有的，一般的字典不能进行此类运算

## `defaultdict`类

- `defaultdict` 是 `collections` 模块中的一个类，它是一个字典（dict）的子类，主要特点是**为不存在的键提供一个默认值**，避免了 `KeyError` 异常。
    
- 初始化：
    
    ```python
    from collections import defaultdict
    
    # 1. 使用内置类型作为默认工厂
    dd_int = defaultdict(int)      # 默认值: 0
    dd_list = defaultdict(list)    # 默认值: []
    dd_dict = defaultdict(dict)    # 默认值: {}
    dd_set = defaultdict(set)      # 默认值: set()
    
    # 2. 使用 lambda 函数自定义默认值
    dd_zero = defaultdict(lambda: 0)
    dd_custom = defaultdict(lambda: "未知")
    dd_random = defaultdict(lambda: random.randint(1, 10))
    
    # 3. 使用普通函数
    def get_default():
        return {"status": "active", "count": 0}
    
    dd_complex = defaultdict(get_default)
    
    # 4. 从已有字典创建
    existing_dict = {'a': 1, 'b': 2}
    dd_from_dict = defaultdict(int, existing_dict)
    
    ```
    
    实际上字典在访问不存在的键时会调用这些函数，将这些函数的返回值作为不存在键的默认值。参数必须为可调用对象或无参函数。
    
    比如调用int，`int()`返回值为0；使用`lambda`表达式，返回对应的值
    
    第二个参数为可选参数，用于初始化字典的初始数据
    
    ```python
    from collections import defaultdict
    
    # 2.1 使用字典（dict）初始化
    initial_dict = {'a': 1, 'b': 2}
    dd1 = defaultdict(int, initial_dict)
    print(dd1['c'])  # 0（默认值）
    print(dd1['a'])  # 1（来自初始字典）
    
    # 2.2 使用关键字参数初始化
    dd2 = defaultdict(int, a=1, b=2, c=3)
    print(dd2['d'])  # 0（默认值）
    print(dd2['a'])  # 1
    
    # 2.3 使用可迭代对象（键值对）初始化
    pairs = [('x', 10), ('y', 20), ('z', 30)]
    dd3 = defaultdict(int, pairs)
    print(dd3['w'])  # 0
    print(dd3['x'])  # 10
    
    # 2.4 使用另一个字典（包括defaultdict）初始化
    source_dd = defaultdict(int, {'m': 100, 'n': 200})
    dd4 = defaultdict(list, source_dd)  # 注意：这里默认工厂变了！
    print(dd4['m'])     # 100（值来自source_dd）
    print(dd4['new'])   # []（新键使用新的默认工厂）
    
    # 2.5 使用映射对象初始化
    from types import MappingProxyType
    readonly_dict = MappingProxyType({'p': 1, 'q': 2})
    dd5 = defaultdict(int, readonly_dict)
    ```

## `OrderedDict`类

- 有序字典（`OrderedDict`）是 `collections` 模块中的一个类，它是一个字典子类，**保持键值对的插入顺序**。
    
- 在 Python 3.7 之前，普通字典不保证顺序，Python 3.7+ 后普通字典也保持顺序，但 OrderedDict 有额外功能。
    
- 创建方法：
    
    ```python
    from collections import OrderedDict
    
    # 方法1: 创建空 OrderedDict
    od1 = OrderedDict()
    od1['a'] = 1
    od1['b'] = 2
    od1['c'] = 3
    
    # 方法2: 从可迭代对象创建
    od2 = OrderedDict([('x', 10), ('y', 20), ('z', 30)])
    
    # 方法3: 使用关键字参数
    od3 = OrderedDict(a=1, b=2, c=3)  # 注意：Python 3.6 前不保证顺序
    
    print("od1:", list(od1.items()))  # [('a', 1), ('b', 2), ('c', 3)]
    print("od2:", list(od2.items()))  # [('x', 10), ('y', 20), ('z', 30)]
    ```
    
- OrderedDict中的元素顺序保持插入时的顺序，更新已有键的值不会改变顺序，删除并重新添加会添加到最后。
    
- 特有方法：
    
    1. 移动一个键值对到一端
        
        ```python
        from collections import OrderedDict
        
        od = OrderedDict([('a', 1), ('b', 2), ('c', 3), ('d', 4)])
        
        # 移动到末尾（默认）
        od.move_to_end('b')
        print("b移动到末尾:", list(od.keys()))  # ['a', 'c', 'd', 'b']
        
        # 移动到开头
        od.move_to_end('d', last=False)
        print("d移动到开头:", list(od.keys()))  # ['d', 'a', 'c', 'b']
        
        # 处理不存在的键
        try:
            od.move_to_end('x')
        except KeyError as e:
            print(f"键不存在: {e}")
        ```
        
    2. 移除并返回一个键值对
        
        ```python
        from collections import OrderedDict
        
        od = OrderedDict([('a', 1), ('b', 2), ('c', 3)])
        
        # 移除最后一个（默认）
        last_item = od.popitem()
        print("移除最后:", last_item)  # ('c', 3)
        print("剩余:", dict(od))       # {'a': 1, 'b': 2}
        
        # 移除第一个
        first_item = od.popitem(last=False)
        print("移除第一个:", first_item)  # ('a', 1)
        print("剩余:", dict(od))         # {'b': 2}
        
        # 空字典时引发 KeyError
        empty_od = OrderedDict()
        try:
            empty_od.popitem()
        except KeyError as e:
            print(f"空字典错误: {e}")
        ```

## `deque`类

- `deque`（双端队列）是 `collections` 模块中的一个类，是一个**线程安全的双向队列**，支持从两端高效添加和删除元素。
    
- `deque` 从两端的插入和删除都是O(1)级别，，而列表从前端的插入和删除都是O(n)级别。`deque`不支持随机访问。
    
- 创建双端队列：
    
    ```python
    from collections import deque
    
    # 1. 创建空 deque
    d1 = deque()
    print(f"空 deque: {d1}")  # deque([])
    
    # 2. 从可迭代对象创建
    d2 = deque([1, 2, 3, 4, 5])
    print(f"从列表创建: {d2}")  # deque([1, 2, 3, 4, 5])
    
    d3 = deque('hello')
    print(f"从字符串创建: {d3}")  # deque(['h', 'e', 'l', 'l', 'o'])
    
    # 3. 指定最大长度
    d4 = deque([1, 2, 3], maxlen=5)
    print(f"有最大长度限制: {d4}, maxlen={d4.maxlen}")
    
    # 4. 从生成器创建
    d5 = deque(range(5))
    print(f"从 range 创建: {d5}")  # deque([0, 1, 2, 3, 4])
    
    # 5. 从其他 deque 创建
    d6 = deque(d5)
    print(f"从 deque 复制: {d6}")
    ```
    
    `deque()`函数还有第二个参数`maxlen`，可以指定`deque`长度，当超过最大长度时会自动丢弃另一端。
    
- 操作：
    
    1. 从两端添加
    
    ```python
    from collections import deque
    
    d = deque([2, 3, 4])
    
    # 从右端添加（尾部）
    d.append(5)
    print(f"append(5) 后: {d}")  # deque([2, 3, 4, 5])
    
    # 从左端添加（头部）
    d.appendleft(1)
    print(f"appendleft(1) 后: {d}")  # deque([1, 2, 3, 4, 5])
    
    # 批量添加
    d.extend([6, 7, 8])
    print(f"extend([6,7,8]) 后: {d}")  # deque([1, 2, 3, 4, 5, 6, 7, 8])
    
    d.extendleft([0, -1])  # 注意：添加顺序是逆序的！
    print(f"extendleft([0,-1]) 后: {d}")  # deque([-1, 0, 1, 2, 3, 4, 5, 6, 7, 8])
    # 相当于：d.appendleft(0); d.appendleft(-1)
    ```
    
    2. 从两端移除
    
    ```python
    from collections import deque
    
    d = deque([1, 2, 3, 4, 5, 6])
    
    # 从右端移除（尾部）
    right = d.pop()
    print(f"pop() 移除: {right}, 剩余: {d}")  # 6, deque([1, 2, 3, 4, 5])
    
    # 从左端移除（头部）
    left = d.popleft()
    print(f"popleft() 移除: {left}, 剩余: {d}")  # 1, deque([2, 3, 4, 5])
    
    # 清空 deque
    d.clear()
    print(f"clear() 后: {d}")  # deque([])
    
    # 移除特定元素
    d = deque([1, 2, 3, 2, 4, 2])
    d.remove(2)  # 移除第一个匹配的元素
    print(f"remove(2) 后: {d}")  # deque([1, 3, 2, 4, 2])
    ```
    
    3. 旋转操作
    
    ```python
    from collections import deque
    
    d = deque([1, 2, 3, 4, 5])
    
    # 向右旋转（正数）
    d.rotate(2)  # 向右移动2个位置
    print(f"rotate(2) 后: {d}")  # deque([4, 5, 1, 2, 3])
    # 相当于：元素从右端移到左端
    
    # 向左旋转（负数）
    d.rotate(-2)  # 向左移动2个位置
    print(f"rotate(-2) 后: {d}")  # deque([1, 2, 3, 4, 5])
    # 相当于：元素从左端移到右端
    
    # 旋转超过长度
    d = deque([1, 2, 3, 4, 5])
    d.rotate(7)  # rotate(7) 等价于 rotate(7 % 5 = 2)
    print(f"rotate(7) 后: {d}")  # deque([4, 5, 1, 2, 3])
    ```
    
    4. 其他方法
    
    ```python
    from collections import deque
    
    d = deque([1, 2, 3, 4, 5])
    
    # 计数
    print(f"元素 2 出现次数: {d.count(2)}")  # 1
    
    # 索引查找
    print(f"元素 3 的索引: {d.index(3)}")  # 2
    
    # 插入元素
    d.insert(2, 99)  # 在索引2处插入99
    print(f"insert(2, 99) 后: {d}")  # deque([1, 2, 99, 3, 4, 5])
    
    # 反转（原地）
    d.reverse()
    print(f"reverse() 后: {d}")  # deque([5, 4, 3, 99, 2, 1])
    
    # 复制
    d_copy = d.copy()
    print(f"副本: {d_copy}")
    ```

## `ChainMap`类

- `ChainMap` 是 `collections` 模块中的一个类，它可以将多个字典（或其他映射）**链接在一起**，形成一个逻辑上的单一映射。当你查找一个键时，它会**按顺序在每个映射中搜索**，直到找到为止。
    
- 创建ChainMap:
    
    ```python
    from collections import ChainMap
    
    # 方法1: 从多个字典创建
    dict1 = {'a': 1, 'b': 2}
    dict2 = {'b': 3, 'c': 4}
    dict3 = {'c': 5, 'd': 6}
    
    chain = ChainMap(dict1, dict2, dict3)
    print(chain)  # ChainMap({'a': 1, 'b': 2}, {'b': 3, 'c': 4}, {'c': 5, 'd': 6})
    
    # 方法2: 从可迭代对象创建
    chain2 = ChainMap(*[dict1, dict2, dict3])
    
    # 方法3: 创建空 ChainMap
    empty_chain = ChainMap()
    print(empty_chain)  # ChainMap({})
    
    # 方法4: 使用关键字参数（每个参数都必须是映射）
    chain3 = ChainMap(dict1, **{'e': 7, 'f': 8})  # 注意：这里实际是 dict2
    
    ```
    
- 查找元素：
    
    ```python
    from collections import ChainMap
    
    dict1 = {'a': 1, 'b': 2}
    dict2 = {'b': 3, 'c': 4}
    dict3 = {'c': 5, 'd': 6}
    
    chain = ChainMap(dict1, dict2, dict3)
    
    # 查找过程：dict1 -> dict2 -> dict3
    print("查找过程示例:")
    print(f"chain['a'] = {chain['a']}")    # 1 (来自 dict1)
    print(f"chain['b'] = {chain['b']}")    # 2 (来自 dict1，找到就停止)
    print(f"chain['c'] = {chain['c']}")    # 4 (来自 dict2，dict1 中没有)
    print(f"chain['d'] = {chain['d']}")    # 6 (来自 dict3，前面的都没有)
    
    # 不存在的键会引发 KeyError
    try:
        print(chain['e'])
    except KeyError as e:
        print(f"KeyError: {e}")  # 'e'
    ```
    
- 特性和方法：
    
    ```python
    from collections import ChainMap
    
    dict1 = {'a': 1, 'b': 2}
    dict2 = {'b': 3, 'c': 4}
    dict3 = {'d': 5}
    
    chain = ChainMap(dict1, dict2, dict3)
    
    # maps 属性返回底层映射的列表
    print("maps 属性:", chain.maps)
    # 输出: [{'a': 1, 'b': 2}, {'b': 3, 'c': 4}, {'d': 5}]
    
    # 可以直接修改 maps
    chain.maps.append({'e': 6})  # 添加新的映射
    print("添加后:", chain.maps)
    print("现在可以访问 e:", chain['e'])  # 6
    
    # 反转查找顺序
    chain.maps.reverse()
    print("反转后 maps:", chain.maps)
    print("现在 b 的值:", chain['b'])  # 3 (来自原来的 dict2，现在是第一个)
    ```

# `itertools`库

- Python 的 `itertools` 是一个用于创建高效迭代器的标准库模块。它提供了一系列生成迭代器的函数，用于执行常见的迭代任务，如组合、排列、累加等。

## 1. 无限迭代器

这些迭代器会无限生成数据，使用时需要配合 `break` 或限制条件。

- `count(start=0, step=1)`：生成从 `start` 开始，步长为 `step` 的等差数列
```python
from itertools import count
for i in count(5, 2):
    if i > 15: break
    print(i)  # 输出: 5, 7, 9, 11, 13, 15
```

- `cycle(iterable)`：无限循环遍历可迭代对象。
```python
from itertools import cycle
colors = cycle(['red', 'green', 'blue'])
for _ in range(5):
    print(next(colors))  # 输出: red, green, blue, red, green
```

- `repeat(object, times=None)`：重复生成同一个对象，可指定次数。
```python
from itertools import repeat
list(repeat('A', 3))  # 输出: ['A', 'A', 'A']
```

## 2. 组合生成器

用于生成排列、组合和笛卡尔积

- `product(*iterables, repeat=1)`：计算笛卡尔积（嵌套循环的替代）。
```python
from itertools import product
list(product('AB', '12'))  # 输出: [('A', '1'), ('A', '2'), ('B', '1'), ('B', '2')]
```

- `permutations(iterable, r=None)`：生成所有长度为 `r` 的排列（顺序有关）。
```python
from itertools import permutations
list(permutations('ABC', 2))  # 输出: [('A','B'), ('A','C'), ('B','A'), ('B','C'), ('C','A'), ('C','B')]
```

（内部实现原理为dfs，所以下标组合是按照升序的顺序返回值的）

- `combinations(iterable, r)`：生成所有长度为 `r` 的组合（顺序无关，无重复）。
```python
from itertools import combinations
list(combinations('ABC', 2))  # 输出: [('A','B'), ('A','C'), ('B','C')]
```

- `combinations_with_replacement(iterable, r)`：允许元素重复的组合。
```python
from itertools import combinations_with_replacement
list(combinations_with_replacement('AB', 2))  # 输出: [('A','A'), ('A','B'), ('B','B')]
```

## 3. 短序列迭代器

基于条件截断或选择迭代器中的元素。

- `accumulate(iterable, func=operator.add)`：返回累积值（默认求和）。
```python
from itertools import accumulate
list(accumulate([1, 2, 3, 4]))  # 输出: [1, 3, 6, 10]
```

- `chain(*iterables)`：将多个可迭代对象串联成一个迭代器。
```python
from itertools import chain
list(chain('AB', 'CD'))  # 输出: ['A', 'B', 'C', 'D']
```

- `compress(data, selectors)`：根据选择器筛选数据。
```python
from itertools import compress
list(compress('ABCDEF', [1, 0, 1, 0, 1, 1]))  # 输出: ['A', 'C', 'E', 'F']
```

- `dropwhile(predicate, iterable)`：丢弃满足条件的元素，直到条件不成立后返回剩余所有。
```python
from itertools import dropwhile
list(dropwhile(lambda x: x < 3, [1, 2, 3, 4, 1]))  # 输出: [3, 4, 1]
```

- `takewhile(predicate, iterable)`：与 `dropwhile` 相反，返回满足条件的元素，直到条件不成立停止。
```python
from itertools import takewhile
list(takewhile(lambda x: x < 3, [1, 2, 3, 4, 1]))  # 输出: [1, 2]
```

- `filterfalse(predicate, iterable)`：返回不满足条件的元素（与 `filter` 相反）。
```python
from itertools import filterfalse
list(filterfalse(lambda x: x % 2, [1, 2, 3, 4]))  # 输出: [2, 4]
```

- `islice(iterable, start, stop, step)`：对迭代器切片。
```python
from itertools import islice
list(islice('ABCDEFG', 2, 5))  # 输出: ['C', 'D', 'E']
```