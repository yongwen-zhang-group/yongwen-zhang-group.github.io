# 课题组英文主页

Yongwen Zhang (张永文) Research Group 的英文主页使用免费的 GitHub Pages 托管。网站地址为 [yongwen-zhang-group.github.io](https://yongwen-zhang-group.github.io/)。

## 查看页面

Open `index.html` for the homepage, `publications.html` to browse papers by year, or `news.html` for the complete news archive. All three pages work offline.

## 更新内容

主页资料在 `content/site.json`，论文引文在 `content/publications.json`。组名为 Yongwen Zhang (张永文) Research Group，副标题为 Complex Systems Science。News 是导航中的固定栏目，位于 People 和 Publications 之间。

People 先展示负责人张永文的报告现场照和简介。Group Members 依次展示三位教师和在读研究生，Alumni 列出已毕业学生。

- `name`：课题组英文名称；`short_name`：简写。
- `affiliation`：学校、院系。
- `headline`、`introduction`：组名下方的副标题与首页简介。`scholar_url` 用于负责人简介中的 Google Scholar 链接。
- `research`：研究方向列表，每项包含 `title` 和 `description`，可在 `figure` 中填写配图、图注和来源。
- `people`：成员列表，按数组顺序展示。每项包含 `name`（英文姓名）、`name_native`（中文姓名记录）、`role`、`bio` 和 `image`（本地照片路径）。需要展示学校主页链接时填写 `profile_url`。照片不可用时显示姓名首字母。
- `image_crop`：可选照片取景范围。张永文的报告现场照采用方形取景，保留双手、遥控器和麦克风。
- `students` 中的学生按录入顺序显示。`role` 记录培养阶段，`start_year` 记录入学年，`bio` 记录研究方向。`alumni` 每人列一条，`degree` 和 `graduation_year` 分别记录在组内取得的最高学位和该学位的毕业年份。
- **Publications.** The homepage and publication directory initially show the most recent year in `content/publications.json`. Select a year to read or share that year's list. Enter each paper once with its `title`, `authors` in byline order, `journal`, `year`, `volume`, `locator` (pages or article number), and `doi`. Volume and pages may be blank for online-first articles. Use the exact byline spelling in `corresponding_authors` to mark those authors with an asterisk. Keep the verification link or author confirmation in `correspondence_source`.
- **News.** Add each update once to `news` in `content/site.json`, with a `date` (YYYY-MM-DD or YYYY-MM), an English `title`, and optional `text`. The homepage and archive show the latest update. Select **Earlier news** to expand older entries, grouped by year with the newest first. Use `figure` for one image or `figures` for a set of photos. Give each image a `preview` path, dimensions, `alt` text and a `caption`. Optional fields include `full` for a larger image, `source` for the credit link, and `url` on the news item for a linked headline.
- `opportunities`：招生、招聘和合作信息。
- `email` 为联系邮箱，`address` 可按顺序填写多个单位地址。重点实验室的英文名采用[昆明理工大学理学院的署名格式](https://lxy.kust.edu.cn/info/1151/2522.htm)。

Run `python3 scripts/build.py` after editing the content or templates. Publish the generated `index.html`, `publications.html`, `news.html` and the `assets` directory. Visitors do not need Python.

正式发布使用 `"preview": false`。如需仅在本地审阅草稿，可临时改为 `true` 并生成预览，定稿后恢复 `false` 再生成发布文件。

首页影像采用旅行者 1 号 1990 年 2 月 14 日拍摄的《暗淡蓝点》，图片署名 NASA/JPL-Caltech。网页使用 2020 年再处理版本，等比例缩小并保存到本地。[NASA/JPL 影像说明](https://www.jpl.nasa.gov/images/pia23645-pale-blue-dot-revisited/)

联系区的课题组合影拍摄于 2026 年 5 月 29 日滇池徒步时，图注使用活动日期。

## 将更新发布到 GitHub Pages

1. 修改本地 `content` 中的资料或 `assets` 中的图片。
2. 在项目目录中运行 `python3 scripts/build.py`，随后用浏览器打开 `index.html` 预览。
3. 在 GitHub Desktop 的 **Changes** 中核对资料、图片和生成的网页，填写改动说明，点击 **Commit to main**。
4. 点击 **Push origin**，等待 GitHub Pages 发布后打开 [课题组主页](https://yongwen-zhang-group.github.io/) 核对更新。

网站由课题组组织的[主页仓库](https://github.com/yongwen-zhang-group/yongwen-zhang-group.github.io)发布。在仓库的 **Settings → Pages** 中选择 **Deploy from a branch → main → /(root)**。发布记录可在 **Actions** 中查看。[GitHub Pages 发布文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
