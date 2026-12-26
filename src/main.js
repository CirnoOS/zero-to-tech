import "./assets/css/main.css";

const now = new Date();

const dateElement = document.querySelector("#today-date");

if (dateElement) {
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  dateElement.dateTime = `${year}-${month}-${day}`;
  dateElement.textContent = `${year}.${month}.${day}`;
}

const poems = [
  { line: "床前明月光，疑是地上霜。", author: "李白", title: "静夜思" },
  { line: "举头望明月，低头思故乡。", author: "李白", title: "静夜思" },
  { line: "春眠不觉晓，处处闻啼鸟。", author: "孟浩然", title: "春晓" },
  { line: "夜来风雨声，花落知多少。", author: "孟浩然", title: "春晓" },
  { line: "白日依山尽，黄河入海流。", author: "王之涣", title: "登鹳雀楼" },
  { line: "欲穷千里目，更上一层楼。", author: "王之涣", title: "登鹳雀楼" },
  { line: "锄禾日当午，汗滴禾下土。", author: "李绅", title: "悯农" },
  { line: "谁知盘中餐，粒粒皆辛苦。", author: "李绅", title: "悯农" },
  { line: "红豆生南国，春来发几枝。", author: "王维", title: "相思" },
  { line: "愿君多采撷，此物最相思。", author: "王维", title: "相思" },
  { line: "空山不见人，但闻人语响。", author: "王维", title: "鹿柴" },
  { line: "返景入深林，复照青苔上。", author: "王维", title: "鹿柴" },
  { line: "独在异乡为异客，每逢佳节倍思亲。", author: "王维", title: "九月九日忆山东兄弟" },
  { line: "劝君更尽一杯酒，西出阳关无故人。", author: "王维", title: "送元二使安西" },
  { line: "渭城朝雨浥轻尘，客舍青青柳色新。", author: "王维", title: "送元二使安西" },
  { line: "千山鸟飞绝，万径人踪灭。", author: "柳宗元", title: "江雪" },
  { line: "孤舟蓑笠翁，独钓寒江雪。", author: "柳宗元", title: "江雪" },
  { line: "两个黄鹂鸣翠柳，一行白鹭上青天。", author: "杜甫", title: "绝句" },
  { line: "窗含西岭千秋雪，门泊东吴万里船。", author: "杜甫", title: "绝句" },
  { line: "好雨知时节，当春乃发生。", author: "杜甫", title: "春夜喜雨" },
  { line: "随风潜入夜，润物细无声。", author: "杜甫", title: "春夜喜雨" },
  { line: "会当凌绝顶，一览众山小。", author: "杜甫", title: "望岳" },
  { line: "国破山河在，城春草木深。", author: "杜甫", title: "春望" },
  { line: "烽火连三月，家书抵万金。", author: "杜甫", title: "春望" },
  { line: "日照香炉生紫烟，遥看瀑布挂前川。", author: "李白", title: "望庐山瀑布" },
  { line: "飞流直下三千尺，疑是银河落九天。", author: "李白", title: "望庐山瀑布" },
  { line: "朝辞白帝彩云间，千里江陵一日还。", author: "李白", title: "早发白帝城" },
  { line: "两岸猿声啼不住，轻舟已过万重山。", author: "李白", title: "早发白帝城" },
  { line: "故人西辞黄鹤楼，烟花三月下扬州。", author: "李白", title: "黄鹤楼送孟浩然之广陵" },
  { line: "孤帆远影碧空尽，唯见长江天际流。", author: "李白", title: "黄鹤楼送孟浩然之广陵" },
  { line: "桃花潭水深千尺，不及汪伦送我情。", author: "李白", title: "赠汪伦" },
  { line: "长风破浪会有时，直挂云帆济沧海。", author: "李白", title: "行路难·其一" },
  { line: "天生我材必有用，千金散尽还复来。", author: "李白", title: "将进酒" },
  { line: "举杯邀明月，对影成三人。", author: "李白", title: "月下独酌·其一" },
  { line: "春江潮水连海平，海上明月共潮生。", author: "张若虚", title: "春江花月夜" },
  { line: "海上生明月，天涯共此时。", author: "张九龄", title: "望月怀远" },
  { line: "月落乌啼霜满天，江枫渔火对愁眠。", author: "张继", title: "枫桥夜泊" },
  { line: "姑苏城外寒山寺，夜半钟声到客船。", author: "张继", title: "枫桥夜泊" },
  { line: "清明时节雨纷纷，路上行人欲断魂。", author: "杜牧", title: "清明" },
  { line: "借问酒家何处有，牧童遥指杏花村。", author: "杜牧", title: "清明" },
  { line: "远上寒山石径斜，白云生处有人家。", author: "杜牧", title: "山行" },
  { line: "停车坐爱枫林晚，霜叶红于二月花。", author: "杜牧", title: "山行" },
  { line: "千里莺啼绿映红，水村山郭酒旗风。", author: "杜牧", title: "江南春" },
  { line: "相见时难别亦难，东风无力百花残。", author: "李商隐", title: "无题" },
  { line: "春蚕到死丝方尽，蜡炬成灰泪始干。", author: "李商隐", title: "无题" },
  { line: "何当共剪西窗烛，却话巴山夜雨时。", author: "李商隐", title: "夜雨寄北" },
  { line: "夕阳无限好，只是近黄昏。", author: "李商隐", title: "乐游原" },
  { line: "千锤万凿出深山，烈火焚烧若等闲。", author: "于谦", title: "石灰吟" },
  { line: "粉骨碎身浑不怕，要留清白在人间。", author: "于谦", title: "石灰吟" },
  { line: "咬定青山不放松，立根原在破岩中。", author: "郑燮", title: "竹石" },
  { line: "千磨万击还坚劲，任尔东西南北风。", author: "郑燮", title: "竹石" },
  { line: "不要人夸好颜色，只留清气满乾坤。", author: "王冕", title: "墨梅" },
  { line: "采菊东篱下，悠然见南山。", author: "陶渊明", title: "饮酒·其五" },
  { line: "山气日夕佳，飞鸟相与还。", author: "陶渊明", title: "饮酒·其五" },
  { line: "海内存知己，天涯若比邻。", author: "王勃", title: "送杜少府之任蜀州" },
  { line: "不畏浮云遮望眼，自缘身在最高层。", author: "王安石", title: "登飞来峰" },
  { line: "春风又绿江南岸，明月何时照我还。", author: "王安石", title: "泊船瓜洲" },
  { line: "爆竹声中一岁除，春风送暖入屠苏。", author: "王安石", title: "元日" },
  { line: "人生自古谁无死，留取丹心照汗青。", author: "文天祥", title: "过零丁洋" },
  { line: "但愿人长久，千里共婵娟。", author: "苏轼", title: "水调歌头·明月几时有" },
  { line: "不识庐山真面目，只缘身在此山中。", author: "苏轼", title: "题西林壁" },
  { line: "欲把西湖比西子，淡妆浓抹总相宜。", author: "苏轼", title: "饮湖上初晴后雨" },
  { line: "竹外桃花三两枝，春江水暖鸭先知。", author: "苏轼", title: "惠崇春江晚景" },
  { line: "小荷才露尖尖角，早有蜻蜓立上头。", author: "杨万里", title: "小池" },
  { line: "接天莲叶无穷碧，映日荷花别样红。", author: "杨万里", title: "晓出净慈寺送林子方" },
  { line: "春色满园关不住，一枝红杏出墙来。", author: "叶绍翁", title: "游园不值" },
  { line: "问渠那得清如许？为有源头活水来。", author: "朱熹", title: "观书有感·其一" },
  { line: "纸上得来终觉浅，绝知此事要躬行。", author: "陆游", title: "冬夜读书示子聿" },
  { line: "山重水复疑无路，柳暗花明又一村。", author: "陆游", title: "游山西村" },
  { line: "生当作人杰，死亦为鬼雄。", author: "李清照", title: "夏日绝句" },
  { line: "知否，知否？应是绿肥红瘦。", author: "李清照", title: "如梦令·昨夜雨疏风骤" },
];

const poemLine = document.querySelector("#daily-poem-line");
const poemAuthor = document.querySelector("#daily-poem-author");
const poemTitle = document.querySelector("#daily-poem-title");

if (poemLine && poemAuthor && poemTitle) {
  const dayNumber = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
  );
  const poem = poems[dayNumber % poems.length];

  poemLine.textContent = poem.line;
  poemAuthor.textContent = poem.author;
  poemTitle.textContent = poem.title;
}

const siteNav = document.querySelector(".site-nav");

if (siteNav) {
  const trigger = siteNav.querySelector(".site-nav__trigger");

  const setExpanded = (expanded) => {
    trigger.setAttribute("aria-expanded", String(expanded));
  };

  siteNav.addEventListener("mouseenter", () => setExpanded(true));
  siteNav.addEventListener("mouseleave", () => {
    if (!siteNav.contains(document.activeElement)) setExpanded(false);
  });
  siteNav.addEventListener("focusin", () => setExpanded(true));
  siteNav.addEventListener("focusout", () => {
    if (!siteNav.matches(":hover")) setExpanded(false);
  });
  trigger.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    setExpanded(isOpen);
  });
  siteNav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      siteNav.classList.remove("is-open");
      setExpanded(false);
      trigger.focus();
    }
  });
}

const calendarGrid = document.querySelector("#calendar-grid");

if (calendarGrid) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < firstWeekday; i += 1) {
    const blank = document.createElement("li");
    blank.className = "calendar__day calendar__day--empty";
    blank.setAttribute("aria-hidden", "true");
    fragment.appendChild(blank);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const cell = document.createElement("li");
    const weekday = new Date(year, month, day).getDay();
    cell.className = "calendar__day";
    cell.textContent = String(day);

    if (weekday === 0 || weekday === 6) {
      cell.classList.add("calendar__day--weekend");
    }

    if (day === now.getDate()) {
      cell.classList.add("calendar__day--today");
      cell.setAttribute("aria-current", "date");
    }

    fragment.appendChild(cell);
  }

  calendarGrid.replaceChildren(fragment);
  calendarGrid.setAttribute("aria-label", `${year} 年 ${month + 1} 月日历`);

  const monthLabel = document.querySelector("#calendar-month");
  if (monthLabel) {
    monthLabel.textContent = `${year} 年 ${month + 1} 月`;
  }

  const fallback = document.querySelector("#calendar-fallback");
  if (fallback) {
    fallback.hidden = true;
  }

  const yearProgress = document.querySelector("#year-progress");
  if (yearProgress) {
    const yearStart = new Date(year, 0, 1);
    const yearEnd = new Date(year + 1, 0, 1);
    const percent = Math.floor(((now - yearStart) / (yearEnd - yearStart)) * 100);
    yearProgress.textContent = `今年已走过 ${percent}%`;
  }
}
