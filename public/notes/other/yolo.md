## 0. 入门教程推荐
[YOLO入门视频教程](https://www.bilibili.com/video/BV182bZzMEYD/)

## 1. 模型推理

模板代码：
```python
from ultralytics import YOLO
model = YOLO(r"yolo11n.pt") # 模型名
model.predict(
	source=r"ultralytics/assets", 
	save=True,
	show=False,
)
```

`source`: 待预测的图片文件夹路径
`save`: 预测后保存结果
`show`: 预测后是否立即显示结果

`source` 多种类型文件，值为0表示打开摄像头
摄像头预测的每一帧结果放在内存

`model.task` 表示模型支持的任务类型
`model.names` 表示支持的目标类型

模型从小到大分别是
n, s, m, l, x
(nano, small, medium, large, extra-large)

常见yolo模型支持的任务类别
![[Pasted image 20261213175219.png]]


## 2. 模型训练

模板代码

```python
from ultralytics import YOLO

if __name__ == "__main__":
	model = YOLO(r"yolo11n.pt") # 模型名
	model.train(
		data=r"coco8.yaml",  
		epochs=10,
		imgsz=640,
		batch=2,
		cache=False,
		workers=0,
	)
```

- `data` 表示用于训练的数据集**配置文件**存放的路径，默认以 `./ultralytics/cfg/datasets`为根目录，大多数 `.yaml` 数据集配置文件就放在这里
	- 数据集配置文件是一个 `.yaml` 文件，告诉 yolo 训练集，验证集，测试集的路径
	- `path` 是数据集文件夹的路径，以 `./datasets/` 为根目录
	- `train` `val` `test` 是各个数据集文件夹的路径，以上面的 `path` 根目录，没有这个数据集就不写
	- 标签文件夹与上面的 `train` `val` `test` 一一对应，不需要手动指明，寻找标签文件夹的时候会把 `train` `val` `test` 指定路径中的 `images` 替换为 `labels`
	- `names` 表示预测的类型
- `epochs` 表示同一批数据训练多少轮
- `imgsz` 表示把图片压缩成多少个像素，它的值必须是32的倍数。一般都是比原图小，否则不改。除了一种情况：图片本身很大，目标很小。图片越小速度越快，效果越差
- `batch`: 把一轮的数据集分批次喂给模型，喂一个批次，模型更新一次参数。批次越多，效果越好，速度越慢。设置成-1会自动进行 `AutoBatch` 
- `cache` 是否使用内存作为缓存，也就是把图片分批完以后加载到内存中再缩放，启用缓存就是`cache="ram"` 缓存同时进行的预处理包括 加载到内存和缩放，能加快训练时间
- `workers` 多开几个进程打包，并且能在模型已经在投喂期间还能进行打包，能加快训练速度，但是占用cpu核心并且占用内存

数据集常用目录结构：
```
dataset_1
	│
	├─images
	│    ├─train
	│    ├─val
	│    └─test
	└─labels
	     ├─train
	     ├─val
	     └─test

dataset_2
	│
	├─ train
	│   ├─images
	│   └─labels
	├─ val
	│   ├─train
	│   ├─val
	│   └─test
	└─ test
	    ├─train
	    ├─val
	    └─test
```

**不管怎样**，把 `images` 换成 `labels` 就能得到对应的标签文件夹
![[Pasted image 20261213184541.png]]
![[Pasted image 20261213184632.png]]

## 3. labelimg

使用 `classes.txt` 这个文件，把数据集配置文件 `coco8.yaml` 的 `names` 部分清理，放到待测的数据集的的 `labels` 目录中 （或者 `label` 目录中待测的数据集目录中）

```bash
conda activate labelimg
labelimg <训练集images的路径> <classes.txt的路径> <训练集标签文件夹路径>
```

还可以把训练集改成验证集