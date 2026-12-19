# 1. 下载uv

使用pip下载到全局环境或者先下载uv再用uv下载python解释器

# 2. 指定镜像源

windows:
`setx UV_DEFAULT_INDEX "镜像源"`
要把`UV_DEFAULT_INDEX`添加到环境变量

# 3. 初始化项目

`uv init 参数`

自动创建`git`相关文件，`main.py`, `pyproject.toml`, `README.md`文件

# 4. 虚拟环境

`uv venv`创建虚拟环境目录`.venv`
```
# linux/macos环境下
.venv/
├── bin/                    # 可执行文件目录 (Windows下是 Scripts)
│   ├── python              # 指向当前环境Python解释器的软链接
│   ├── pip                 # 该环境专用的pip
│   └── activate            # 激活虚拟环境的脚本
├── lib/                    # 库文件目录 (Windows下是 Lib)
│   └── python3.xx/         # 对应Python版本的库文件夹
│       └── site-packages/  # ⭐ 存放所有通过 pip/uv 安装的第三方包
├── pyvenv.cfg              # ⭐ 配置文件，记录虚拟环境的关键信息
└── share/                  # (可选) 共享数据文件
```

# 5. 安装依赖

`uv add 包名`(不需要手动激活虚拟环境，只要在项目根目录下即可)
`uv tree`显示包的依赖关系

# 6. 执行文件

`uv run 待执行文件`
自动在虚拟环境下运行文件

# 7. 分发和使用项目

 项目上传或分发通常不带.venv，但`pyproject.toml`和`uv.lock`要上传。
 使用命令`uv sync`
 读取`pyproject.toml`和`uv.lock`，生成虚拟环境并下载依赖

# 8. 其他命令

`uv remove 包名`
`uv python install 指定版本的python`下载某个版本的python
`uv python pin 版本`指定使用的版本号
`uv python list`列出支持的python版本
`uv self update`更新uv自身
`uv uv self uninstall`卸载
`uv tool install uv配套的工具`下载uv配套的工具