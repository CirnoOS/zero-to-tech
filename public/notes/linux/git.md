# 一、 常用命令

## 基本使用

```bash
# 签名与基本操作
git init # 初始化本地库
git config user.name <用户名>
git config user.email <邮箱> # 都是添加签名（项目级别）
# 保存位置： ./.git/config
git config --global # 是全局签名，当前操作系统的该用户范围
# 保存位置： ~/.gitconfig
git status # 查看工作区和暂存区状态
git add <文件名> # 添加到暂存区，使用 . 暂存所有文件
git commit -m "信息" <文件名> # 将暂存区内容提交到本地库

```

>进入暂存区的文件会被追踪
>修改后需要先 `add` 再提交，也可以使用 `-a` 也可以与 `-m` 组合 `-ma`

```bash
# 历史记录
git rm --cached <文件名> # 撤销上次暂存
git log 
git log --pretty=oneline # 简化输出
git log --oneline # 简化输出
git reflog # 历史版本到当前版本的间隔

```

```bash
# 指针移动与重置
git reset --hard <哈希值>
git reset --hard HEAD^^^ # 后退3个版本
git reset --hard HEAD~n # 后退n个版本

# git reset 本质是移动HEAD指针，只是不同参数决定暂存区和工作区是否重置
# 如果某次删除了文件，并且暂存了但是没有提交，则使用
git reset --hard HEAD
```

> `--soft` 仅在本地库移动 HEAD 指针 
> `--mixed` 本地库移动 HEAD 指针，重置暂存区
> `--hard` 在 `mixed` 基础上重置工作区

```bash
# 比较文件变化
git diff <文件名> # 与暂存区进行比较
git diff <本地库的历史版本> <文件名> # 与某次版本的提交进行比较
git diff HEAD <文件名> # 与HEAD指向版本比较
git diff # 比较所有文件
```

```bash
# 分支相关
git branch -v # 当前分支名以及位置（HEAD指向)
git branch <新分支名> # 在当前位置创建新分支
git checkout <分支名> # 让HEAD切换到该分支
```

```bash
# 合并分支
# 首先要切换到被合并的那个分支
git merge <另一个分支名>
```

## 发生冲突时

状态会显示 `<当前分支名> | MERGING` 表示当前指针HEAD仍在当前分支，但目前由于冲突还没完成当前这个合并操作，此时无法切换分支，拉取与推送，提交等。

在出现冲突的文件中去掉标记并进行更改再 git add ，git commit 以解决冲突

```bash
# 给远程仓库创建别名
git remote add <别名> <原始地址> # 是https地址
git remote -v # 查看所有别名

# 推送
git push <远程库别名或者地址> <待推送的本地库分支名> # https地址方式需要输入密码

# 克隆
git clone <远程库地址> # 会自动初始化本地库，自动创建远程库别名origin

# 拉取
git fetch <远程库地址或别名> <具体要拉取的远程库的某个分支> # 默认在本地的远程追踪分支origin/main，不会自动修改到工作区和本地库
git pull <远程库地址或别名> <具体要拉取的远程库的某个分支> # 合并到当前分支
```

> **本地的远程追踪分支**：追踪的是每一次拉取的远程服务器的状态，最新状态就是上一次的拉取
> pull = fetch + merge，相当于拉取后直接合并到本地库

在多人协作时，某次拉取后，如果本地库和远程库都有更新，就不能推送了。github 要求每次推送必须基于远程服务器的最新版本进行修改。如果推送会时本地进入冲突状态
# 二、原理

![[Pasted image 20261216152730.png]]

如图，**分支指针**就是 main 和 dev ，它们默认指向当前分支的最新提交。
全局的**当前分支指针**，指向的的是当前所在的分支。
使用 `git checkout <分支名>` 时，HEAD会切换到该分支的分支指针（比如 dev ）
而 `git reset <提交>` 则是将当前分支指针移动到某次提交，顺便移动了 HEAD 指针