# RPM(RedHat Package Manager)

.rpm表示一个RPM包，类似于windows的.exe安装文件。
文件名通常长这样：`软件名-版本号-发行号.架构.rpm`，例如
`nginx-1.20.1-10.el7.x86_64.rpm`

`rpm -q 软件包`：查询软件包
`-a`所有软件包
`-qi`展示详细信息
`-e`卸载软甲（指定软件名即可）
`-i`安装软件（必须指定安装包全名）
`-v`显示详细信息
`-h`安装进度条

# YUM(Yellow dog Updater, Modified)仓库

红帽系包管理工具，基于RPM包管理，从指定服务器下载RPM包并安装，自动处理依赖关系

`yum 选项 参数`
`-y`对所有交互式提问回答yes
`install`安装, `update`更新, `check-update`检查更新, `remove`删除, `list`显示所有包信息, `clean`清理过期缓存, `deplist`显示yum软件包的所有依赖关系

## 修改yum源

先下载wget工具 `yum install wget`
下载一个镜像站: `wget 镜像站.repo`
在`/etc/yum.repos.d/`下的一个repo文件中修改，替换对应的文件，如`rocky.repo`

