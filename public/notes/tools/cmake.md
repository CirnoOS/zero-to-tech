以下皆为**Linux环境下**的配置

# 库文件
## 一、 静态库（Static Library，后缀 `.a`）

> **核心本质**：编译期被“复制”进可执行文件的代码归档包。

| 环节          | 具体操作与规则                                                                                                  | 关键命令示例                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **产生（生成）**  | **两步走**：  <br>1. 编译源码生成目标文件（`.o`）  <br>2. 使用 `ar`（归档工具）打包成 `.a` 文件  <br>**（注：无法用 `g++` 一步直接生成真正的 `.a`）** | `g++ -c mylib.cpp -o mylib.o`<br>`-c`指定只编译不连接<br>`ar rcs libmylib.a mylib.o`<br>bash中使用`ar`命令 |
| **命名规则**    | **强制前缀 `lib`** + **自定义名称** + **后缀 `.a`**  <br>（例如：`libmylib.a`，自定义名称为 `mylib`）                           | 链接器查找时，`-lmylib` 会自动补全为 `libmylib.a`                                                          |
| **使用（编译期）** | **链接时**：通过 `-L` 指定库路径，`-l` 指定库名（**去掉前缀和后缀**）  <br>**运行时**：**无需**携带库文件，可执行文件独立运行                          | `g++ main.cpp -L. -lmylib -o app`  <br>`./app`（直接运行，无额外依赖）                                    |
`ar`是一个归档工具
`ar` 生成的文件（`.a`）内部结构分为两部分：
- **文件内容区**：紧挨着存放着多个 `.o` 目标文件的原始二进制数据。
- **符号索引表（Symbol Table）**：这是最关键的部分！它记录了“哪个函数名”在“哪个 `.o` 文件的第几个字节”。
如果有多个库文件，则这样归档： `ar rcs libmylib.a math.o print.o network.o`
常见`ar`参数：

|参数组合|全称|功能|使用场景|
|---|---|---|---|
|**`rcs`**|**Replace, Create, Index**|**创建**新库，或**替换**库中同名文件，并**生成索引**|**最常用**，编译生成静态库的标准写法|
|**`t`**|Table of contents|列出库中包含的所有 `.o` 文件名（不展开内容）|查看静态库里有哪些源文件|
|**`x`**|Extract|从库中**解压**出指定的 `.o` 文件|想单独提取某个模块的二进制代码做分析|
|**`d`**|Delete|从库中**删除**指定的 `.o` 文件|静态库更新时，移除过时的模块|
|**`r`**|Replace|插入或替换库中的 `.o` 文件（不加 `s` 则不生成索引）|极少单独用，通常配合 `s`|
## 二、 动态库（Shared Library，后缀 `.so`）

> **核心本质**：运行时被动态加载的独立二进制文件，多进程可共享内存代码段。

| 环节              | 具体操作与规则                                                                                                                   | 关键命令示例                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **产生（生成）**      | **一步到位或两步走**：  <br>1. **必须**加 `-fPIC`（位置无关代码）编译 `.o`  <br>2. 加 `-shared` 链接生成 `.so`  <br>**（注：可以合并为一条命令，但 `-fPIC` 不可省略）** | **两步**：`g++ -c -fPIC mylib.cpp -o mylib.o`  <br>`g++ -shared mylib.o -o libmylib.so`  <br>**一步**：`g++ -shared -fPIC mylib.cpp -o libmylib.so`                                |
| **命名规则**        | **强制前缀 `lib`** + **自定义名称** + **后缀 `.so`**  <br>（例如：`libmylib.so`，自定义名称为 `mylib`）                                          | 链接器查找时，`-lmylib` 优先匹配 `.so`（动态库优先）                                                                                                                                           |
| **使用（编译期+运行期）** | **编译链接期**：同静态库，用 `-L` 和 `-l`  <br>**运行期（关键）**：系统必须能找到 `.so` 文件，否则启动报错                                                     | **编译**：`g++ main.cpp -L. -lmylib -o app`  <br>**运行（二选一）**：  <br>① 临时设置：`export LD_LIBRARY_PATH=.:$LD_LIBRARY_PATH`  <br>② 编译时写死路径：`g++ main.cpp -Wl,-rpath,. -lmylib -o app` |
使用export设置添加动态库的路径

## 三、 核心命令参数速查表

|参数/工具|作用对象|说明|
|---|---|---|
|`-c`|编译阶段|只编译不链接，生成 `.o` 目标文件|
|`-fPIC`|**仅动态库**|生成位置无关代码（**动态库必须加，静态库禁止加**）|
|`-shared`|**仅动态库**|生成共享库（`.so`）的链接器选项|
|`ar rcs`|**仅静态库**|打包 `.o` 为 `.a` 归档文件（`r`=替换，`c`=创建，`s`=索引）|
|`-L`|链接阶段|指定库文件的搜索路径（例如 `-L.` 表示当前目录）|
|`-l`|链接阶段|指定库名（**自动补全 `lib` 前缀和 `.a/.so` 后缀**，例如 `-lmylib`）|
|`-Wl,-rpath,`|链接阶段|将运行时库搜索路径**硬编码**进可执行文件（解决运行时找不到 `.so` 的问题）|
|`LD_LIBRARY_PATH`|**仅动态库运行时**|环境变量，临时指定 `.so` 的查找路径（优先级高于系统目录）|

- **`LD_LIBRARY_PATH`**：这是 Linux 动态链接器（`ld-linux.so`）专用的**环境变量**。它里面存储着一串目录路径（用冒号隔开）。

# Cmake使用

## 1. 基础用法

```bash
# 大型项目目录树：
project1
├── build # 构建目录，存放makefile文件已经cmake生成的其他文件
├── include # 存放所有头文件
├── src # 存放头文件和main文件，即所有源代码文件
├── bin # 存放最终生成的可执行文件
└── CMakeLists.txt
```

```python
# CMakeLists.txt

# 指定版本号以上的CMake才能执行此文件
cmake_minimum_required(VERSION 版本号) 
# VERSION 是一个关键字

# 给项目指定一个项目名
project(项目名) 

# bin(可随意取名)目录下存最后的可执行文件
set(EXECUTABLE_OUTPUT_PATH ${PROJECT_SOURCE_DIR}/bin)
# EXECUTABLE_OUTPUT_PATH 是一个预定义的变量，存放最终的可执行文件存放的路径
# PROJECT_SOURCE_DIR 是一个预定义变量，存放当前CMakeLists.txt文件的路径

# 将源文件目录的所有源文件都存在SRC_LIST中，这不是预定义变量
aux_source_directory(src SRC_LIST)
# 此处src是源文件目录的名称

# 指定头文件路径
include_directories(include)
# 此处include是头文件目录的名称

# 生成可执行文件
add_executable(main1 ${SRC_LIST})
# main1是可指定的可执行文件的名称
# 后面是依赖的所有源文件,可以指定多个.cpp文件,空格分开,或者像这样使用一个变量

```

```python
set(EXECUTABLE_OUTPUT_PATH ${PROJECT_SOURCE_DIR}/bin)
# 这个写法会把所有可执行文件放到bin中
# 更推荐的写法如下：
set_target_properties(可执行文件1 PROPERTIES
    RUNTIME_OUTPUT_DIRECTORY ${PROJECT_SOURCE_DIR}/bin
)
# PROPERTIES表示要修改target的属性，target就是第一个参数指定的文件
# RUNTIME_OUTPUT_DIRECTORY 表示输出路径，后面指定要放的目录
```

注意：
1. CMakeLists.txt 放在整个项目目录的层级中
2. 在命令行中使用 `cmake CMakeLists.txt所在的目录`
3. cmake生成的其他文件默认放在运行cmake命令的目录，也就是当前目录。因此，要进入build目录再运行cmake命令，使用`cmake ..` ；另外可以在运行cmake命令时使用`-B`参数指定一个目录作为构建目录

## 2. 制作与链接库文件

### 1) 静态库

```python
# 可以用一个自定义的变量来存储所有的依赖的源文件
set(LIB_SRC
	${PROJECT_SOURCE_DIR}/src/a.cpp
	${PROJECT_SOURCE_DIR}/src/b.cpp
	)

add_library(库名称 STATIC 所有依赖的源文件如LIB_SRC)
```

Linux静态库名称格式为`libmylib.a`,但此处该函数指定的库名称为`mylib`,因为cmake会自动补充齐全。

注意，无论是静态还是动态库，生成的位置都默认在make命令的执行目录

### 2) 动态库（共享库）

把`STATIC`换成`SHARED`即可
Linux动态库名称格式为`libmylib.so`

### 3) 指定库文件路径

使用`set`指定宏`LIBRARY_OUTPUT_PATH`
```python
set(LIBRARY_OUTPUT_PATH 库目录)
# 库目录例如 ${PROJECT_SOURCE_DIR}/lib
```

### 4) 链接库

一般写在CMakeLists.txt的最后
```python
# 添加链接时搜索的目录，如果不添加则默认只在系统提供的目录中查找，比如标准库
link_directories(静态或动态库路径)

# 链接静态库
link_libraries(所有需要的静态库文件)

# 链接动态库
target_link_libraries(
	需要加载动态库的文件的名字 # 可以是动态库文件或者可执行文件
	可选PRIVATE|PUBLIC|INTERFACE 要链接的库名1
	可选PRIVATE|PUBLIC|INTERFACE 要链接的库名2
	...
) # 默认PUBLIC 库名可使用不带首尾的名称
# PRIVATE等参数与链接传递有关，类似于类的继承

# 上面链接动态库需要知道库名,对于自制的动态库,库名已经在{PROJECT_SOURCE_DIR}/lib中了
# 例如mylib
# 在系统的标准路径和用户指定的路径中,查找一个指定的库文件,要使用find_library
# 不使用绝对路径和使用set+绝对路径是为了保证可移植性


find_library(mysql mysqlclient) 
# 在系统标准目录/usr/lib中查找libmysqlclient.so并把库的路径存到mysql变量中

find_library(变量名math 动态库名称mymath 动态库路径) 
# 在自定义路径中找动态库,如在${PROJECT_SOURCE_DIR}/lib中找libmymath.so并放到math中
# 实际上自己通过add_library编的库不需要这样,因为这样编出的库属于一个target
# 但是对于非标准的第三方库就需要这样指定路径

# 假如有一个output文件要使用mylib和mysql,可以这样做
set(LIBS1
	mylib
	${mysql}
	其他该程序需要的库
)
target_link_libraries(output &{LIBS1})	
# 虽然这样是可以的,但分别指定库名才是现代推荐的风格
```
在链接系统库或已安装的第三方库时需要用`find_library`指定，而在本项目使用`add_library`编译的库不需要指定就能直接链接，也不需要。
在使用`find_library`时只有库在非标准路径时才指定路径

```bash
# Linux 默认搜索路径:
/usr/lib
/usr/lib64
/lib
/lib64
/usr/local/lib
/usr/local/lib64

# 可以通过以下命令查看
gcc -print-search-dirs | grep libraries
```
系统库不会自动链接，标准库例外。需要手动链接的系统库：
```cpp
#include <pthread.h>   // 需要 -lpthread
#include <dlfcn.h>     // 需要 -ldl
#include <math.h>      // 需要 -lm
```
**虽然find_library()可以用来查系统库，但系统库可以直接被链接器查到，所以直接在target_link_libraries中指定库名即可，不需要使用find_library找系统库比如数学库**。




## 3. CMake常用语法

### set

1. 用于设置变量的值

```python
set(A a.cpp b.cpp c.cpp)
# 或
set(A a.cpp;b.cpp;c.cpp)
```
`aux_source_directory()`命令的效果类似这样

2. 设置C++标准
```python
set(CMAKE_CXX_STANDARD 11) # 等价于-std=c++11
# CMAKE_CXX_STANDARD是一个C++标准宏
```

### 搜索文件

```python
# 1.取出所有可执行文件
aux_source_directory(src SRC_LIST)

# 2.file
file(GLOB/GLOB_RECURSE 变量名 要搜索的文件路径和类型)
# GLOB和GLOB_RECURSE是参数，分别表示在当前目录下找和在当前目录下递归搜索
# 例如file(GLOB MAIN_SRC ${PROJECT_SOURCE_DIR}/src/*.cpp)就是手机src中的所有cpp文件
```

