# 服务管理

centos6 以前的服务都在`/etc/init.d`
管理服务的方法是：`sevice 服务名 start|stop|restart|status`

centos7以后的服务放在`/usr/lib/systemd`，里面是以`d`结尾的守护进程和`service`目录，存放的是真正的系统服务，以`.target`结尾的是服务的集合。
管理方法：`systemctl restart|start|... 服务名`


# 运行级别

不同运行级别提供了不同的服务选项。具体流程是
开机 -> BIOS -> /boot（开机引导）->init进程 ->运行级别 ->运行级别对应的系统服务
常用级别有3和5
查看当前运行级别：`systemctl get-default`
修改运行级别：`systemctl set-default`
`multi-user.target`等价于运行级别3
`graphical.target`等价于运行级别5
更改运行级别：`init 目标运行级别`

# 关机重启

一分钟后关机：`shutdown`
取消关机：`shutdown -c`
立即关机：`shutdown now`
n分钟后关机：`shutdown n`
11:45关机：`shutdown 11:45`
停机关机系统（不断电）：`halt`
关机断电：`poweroff`
重启：`reboot`
`shutdown`的参数：`-H`停机，`-r`重启，`-h`断电
将数据从内存同步到硬盘（linux对磁盘是采用预先读入和延迟写入的设置）：`sync`

# 网络连接

使用ping工具
使用命令`ifconfig`

