---
published: false
---

# Rui Zhou 学术主页设计规范

读者首先要看清研究方向、所在机构和联系方式。浏览论文时，标题、演示、作者、会议信息和复现资源应能一起扫读。本站沿用 Apple HIG 的阅读顺序和对齐原则，借鉴 Material 3 的跨屏重排与触控目标。下列像素值是本站按浏览器默认字号确定的实现值。

## 变更前

先读[前端 Skill](.agents/skills/academic-frontend/SKILL.md)、本规范和[组件 Token](_sass/_tokens.scss)。Jekyll 通过 [Liquid 和 Markdown](_pages/about.md) 生成主页。[主题变量](_sass/_variables.scss) 引入 Token，[样式入口](assets/css/main.scss) 汇集 Sass 组件。修改源文件，勿编辑构建产物。新增样式优先复用已有变量，共用尺寸先加入 Token。媒体的固有尺寸和 SVG 画布按源文件填写。

## 字体、配色与间距

- 正文用站内 Figtree 和系统无衬线后备。Kalam 用于导航姓名。深灰正文、深蓝标题、蓝灰日期、统一的蓝色导师和实验室链接。珊瑚色用在导航指示线和论文署名。保留五类资源各自的默认色。系统要求更强对比度时使用深蓝文字及下划线。
- 浏览器标签页和手机主屏幕图标使用本地保存的 [GitHub 头像](images/favicon.png)，保留黑底，四角透明，圆角半径为边长的 25%。[favicon.ico](favicon.ico) 的 16、32、48 像素版本分别使用 4、8、12 像素圆角。
- 正文字号基准 15，简介 15–16，行高 1.5–1.65。次级文字 13–14，论文标题 17–18，章节标题 21，姓名 24–26。使用相对字号，允许浏览器缩放。站点名称和章节保留可读文字。首页姓名用 h1，章节用 h2，条目或年份用 h3。
- 以 4 为间距基准。组内用 4、8、12，章节前留 32，标题后留 16。条目本身有内边距时相应减少标题间距。图片与论文文字间距 24。圆角用 4、8、12，分隔线 1，焦点轮廓 2。除研究方向外，主要内容用留白和细线分组。
- 导航姓名使用纯文字，字形整体与个人照片水平居中对齐。放大字号后若居中会越过页面左边距，则从左边距起排，保证姓名完整可读。研究方向卡片右下角使用[卡通版宇树 G1](images/research-g1.svg) 半身像，保留深色头盔、蓝色面罩灯带和银白色圆肩，图形与正文间保留至少 20px。保持白色阅读背景。禁止给阅读内容加入会令文字移动的悬浮动画。

## 栅格与响应式

| 可用宽度 | 页面行为 |
| --- | --- |
| 320–599 | 外边距 16。默认照片宽 96，个人信息在旁边，联系方式独占一行，空间不足时按四个主入口和三个社交入口分行。内容宽度达到 552 时，照片和导航姓名使用 144 宽的首列。 |
| 600–767 | 外边距 24。照片宽 144，其余个人资料在右边。导航仍折叠。 |
| 768–924 | 导航可横排，正文在个人资料下方。放大字号时由容器判断是否收起菜单。 |
| 925 及以上 | 正文可用宽度达到 50em 时使用侧栏。含外边距的最大宽度 1248，侧栏默认宽 176–196，随字号缩放，栏距 32–56。导航姓名与照片共用侧栏中心线，首个目录项和正文共用起点。 |

- 导航基础高度 60。移动端菜单可用键盘操作并通过 Escape 关闭。锚点预留导航的实际高度。独立触控目标至少 48，桌面精细指针下的紧凑链接行高至少 32。
- 双栏时个人资料固定在导航下方 28，页脚随正文滚动。窗口高度至多 45em（触摸屏 52em）时联系方式排成两列，前三行依次为 Email 与 CV、GitHub 与 Twitter、LinkedIn 与 YouTube，Google Scholar 在最后一行跨两列左对齐。其余布局保留 Google Scholar 在 CV 后的顺序。保持照片原始比例，空间不足时等比缩小。极矮窗口允许侧栏内滚动以访问全部链接。单栏时个人信息随页面滚动。
- 个人资料中的校名用深蓝色、字重 600。身份与联系方式之间留一条细线。七个入口沿用同一蓝色，图标使用浅蓝圆角底。桌面图标底宽高为 24，紧凑双列为 20，圆角分别为 8 和 6。手机和平板的纯图标入口默认底宽高为 32，触控目标至少 48。
- About Me 保持单栏。研究方向使用末段浅蓝底。容器达到 40em 时显示宽 152 的 G1。较窄时用宽 76 的小图绕排末行，只有能保持原段高度时才显示。News 保留火焰图标与日期时间线。
- 经历按时间倒序排列，两列等宽等高，容器不足两列各 19em 和中间 24 的间距时改为单列。标志共用 40 的方形位置。对有大面积透明留白和深色实心标志可分别设置 `logo_fit: narrow` 和 `logo_fit: dense`，文字起点不变。
- Publications 和 Projects 的图片占 30%，保持完整比例。论文标题与图片顶端对齐，作者左对齐，按正常字距换行，保留全部署名和标记。作者下方合并显示会议简称、年份与全称。容器小于 59em 时论文资源可单占整行，小于 37em 时图在上方。
- 演示使用能说明实验的 WebP 静态封面，和原 GIF 保持相同文件名与比例。启用脚本时，鼠标停留后播放，移开恢复封面。触屏轻触、键盘 Enter 或空格均可切换。同一时刻只播放一项，离开视口或切换标签页时停止。节省流量或减少动态效果时只响应主动播放。
- Honors & Awards 保持按年分组，月份及奖项分别对齐。容器小于 32em 时年份独占一行，小于 16em 时月份也独占一行。

## 渲染与复查

1. 在项目根目录准备 Ruby 和 Node 22 以上环境，执行 `bundle install` 和 `npm ci`。测试优先使用 Playwright Chromium，也支持本机 Chrome。若两者均未安装可用 `npx playwright install chromium`。
2. 运行 `npm run design:check`。脚本在独立临时目录构建和启动站点，结果位于 `tmp/design-review/report.json`。对修改的路径再运行 `npm run design:visual -- /`，可在命令末尾追加文章路径。专项截图在 `tmp/design-review/visual/`。
3. 打开本轮手机、平板和桌面截图。核对导航、照片和正文对齐，检查标题层级、分组留白、长文本换行、菜单、键盘焦点、缩放和演示的动静切换。检查 1280 × 625 下滚到论文与页底后侧栏位置不变、联系方式完整可见，以及手机插图没有遮挡文字或增加段落高度。发现问题修正后重跑并看新图。不得用隐藏溢出、跳过失败页面或删减文案的方式通过检查。
4. [历史文章缺图记录](.agents/skills/academic-frontend/scripts/missing-article-images.json)仅记录旧版已缺失的文件。新增的加载错误必须解决。交付时报告验证范围、截图和仍存在的限制。

## 六套官方规范的取舍依据

以下为各家相关布局与间距章节的摘录性归纳。各行保留原系统单位与范围，勿直接混用。

| 体系和官方章节 | 栅格、间距及断点 | 对齐、层级、留白与本站取舍 |
| --- | --- | --- |
| Apple [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)、[Typography](https://developer.apple.com/design/human-interface-guidelines/typography)、[Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) | 依据安全区、布局参考线、横纵尺寸类别和文本缩放自适应。无统一 Web 栏数、间距表或像素断点。一般按钮命中区建议至少 44×44pt。 | 重要内容靠阅读起点，首缘、缩进、字号与空白表达从属。用于姓名、简介、长文和窄屏重排。 |
| Google Material 3 [Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples/overview)、[Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview)、[Grids](https://m3.material.io/foundations/layout/grids-spacing/grids)、[Spacing](https://m3.material.io/styles/spacing/overview)、[Tokens](https://m3.material.io/styles/spacing/tokens)、[Density](https://m3.material.io/foundations/layout/grids-spacing/density) | 弹性栏网，8dp 基准可细分。窗口下界 600、840、1200、1600dp，紧凑边距 16dp，其余 24dp。[窗口分级说明](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) | 采用主内容与辅助区布局，主栏展示研究，辅栏提供联系方式。缩略图对齐，父级管理分组。采用分级、间距子集与 48px 独立触控目标。 |
| Microsoft [Fluent 2 Layout](https://fluent2.microsoft.design/layout)、[Tokens](https://fluent2.microsoft.design/design-tokens) | 常见 12 栏，Web 4px 基准、2/6/10 微调。各档从 320/480/640/1024/1366/1920px 起。 | 基线对齐文字、居中图标，靠间距分组。工具界面的密度和分级无需额外叠加。 |
| IBM Carbon [Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)、[2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)、[Guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/guidelines) | 8px 基元，2/4/8/12/16/24/32/40/48/64/80/96/160px。320/672/1056/1312/1584px 对应 4/8/16/16/16 栏。 | 文字沿内沿，容器分宽窄密，父级控制堆叠。本站无需 16 栏数据矩阵。 |
| Atlassian [Spacing](https://atlassian.design/foundations/spacing/)、[Grid](https://atlassian.design/foundations/grid/)、[Typography](https://atlassian.design/foundations/typography/) | 8px 基准。0–8 紧邻、12–24 组件、32–80 区段。320/480/768/1024/1440/1768px 对应 2/6/6/12/12/12 栏。 | 顶层参考线约束内容，组内紧、组间松，长文限宽。协作产品的多档网格会与本站分级重复。 |
| Ant Design [布局](https://ant.design/docs/spec/layout/)、[栅格](https://ant.design/components/grid-cn/)、[亲密性](https://ant.design/docs/spec/proximity-cn/)、[对齐](https://ant.design/docs/spec/alignment-cn/) | 24 栏，槽宽推荐 16+8n，间距 8/16/24。xs 下限不设，sm 至 xxxl 下界 576/768/992/1200/1600/1920px。 | 标题共起点，数值右齐，间距体现分组，居中布局先缩外留白。24 栏与后台组件密度对学术主页过重。 |

## 首页交互

- 导航的珊瑚色指示线在横排时随当前章节滑动，折叠菜单保留静态下划线。联系方式的提示和 News 项目卡片支持悬停、键盘聚焦与 Escape 关闭，触屏点击直接访问链接。News 使用同一篇论文的站内封面，优先填充时间线右侧空白。
- G1 保留 SVG 静态后备，指针靠近时改变视线，点击、轻触或键盘激活时微笑。窄屏沿用原有插图显示条件。
- Publications 的右上角放大入口在精细指针悬停或键盘聚焦时出现，触控设备常显。点击后才加载 player 目录的无声 MP4，弹窗包含播放器、标题、资源和 arXiv BibTeX，关闭后停止播放并返回原位置。复制受限时支持手动选择引用。
- 图标和浮层过渡 160ms，导航和机器人 220ms。减少动态效果时停用位移、自动眨眼和缩放。弹窗与预览卡沿用 12px 圆角。
