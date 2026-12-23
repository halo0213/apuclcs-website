# APU CLCS：从 GitHub 到手机打开网站

这份包是可上传的源代码，不含管理员密码、Google 凭证、会员原始 Excel、后台发布记录和反馈数据。请解压后上传文件夹内容，不要把整个 ZIP 当作一个文件上传。

## 先决定要哪一种

| 用途 | 做法 | 会员资料及后台 |
| --- | --- | --- |
| 先用手机试看页面 | GitHub 私人仓库 + Render **Web Service / Free** | 使用演示会员数据；不要在这里正式编辑，免费实例休眠或重新部署会清掉本机保存内容 |
| 正式使用网站 | GitHub 私人仓库 + Render **付费 Web Service + Persistent Disk** | 后台内容可持久保存；Google Sheet 凭证放在 Render Secret Files |

这个项目的 /api、会员排名和 Admin 都需要 Node 服务器。**不要选 GitHub Pages，也不要在 Render 选 Static Site。**GitHub 存代码，Render 提供手机可通过移动数据访问的 HTTPS 地址。

## 1. 解压和检查

1. 下载并解压本 ZIP，得到 `apuclcs-frontend` 文件夹。文件夹里应有 `frontend` 和本说明。
2. 不要把你旧项目的 `frontend/private`、`.env`、`node_modules`、`dist` 复制进这个文件夹。
3. 这份包已经有根目录 `.gitignore`。上传前仍要在 GitHub Desktop 的 **Changes** 列表确认没有 `private/`、`.env`、密钥 JSON、`node_modules/`、`dist/` 或 ZIP。
4. 网站照片、海报和代码是公开网页资源。上传前请确认这些图片、姓名及公开显示的 TP 号码可以向访客展示。

## 2. 上传 GitHub（Windows，使用 GitHub Desktop）

1. 安装并登录 [GitHub Desktop](https://desktop.github.com/)。
2. 点 **File → Add local repository → Choose...**，选择解压后的 `apuclcs-frontend`。如果提示“不是 Git repository”，选择 **Create a repository here**；名称可用 `apuclcs-website`。这一步只在电脑创建版本库。
3. 在左侧 **Changes** 查看待提交文件：应看到 `frontend/src`、`frontend/public`、`frontend/server`、`frontend/prebuilt`、`frontend/package.json` 等；不应看到第 1 步列出的私密文件。
4. 左下角 Summary 写 `Initial website`，点 **Commit to main**。
5. 点 **Publish repository**。仓库名可用 `apuclcs-website`，勾选 **Keep this code private**，再点 **Publish repository**。
6. 浏览器进入你的 GitHub 仓库，确认有 `frontend` 文件夹。以后改代码，在 GitHub Desktop **Commit to main → Push origin**；Render 连接这个仓库后会自动部署更新。

GitHub 的“private”只隐藏源代码；下方 Render 的网站地址仍是公开网页。不要把密码写到 README、代码、提交讯息或 GitHub Issues。即使后来删掉文件，旧提交仍可能保留它。

## 3. Render 免费试看（手机可用移动数据）

1. 打开 [Render Dashboard](https://dashboard.render.com/)，注册／登录，连接你的 GitHub 账号。
2. 点 **New → Web Service**，选择刚才的 `apuclcs-website` 仓库和 `main` 分支。
3. 设定：

   | 栏位 | 填写 |
   | --- | --- |
   | Language / Runtime | Node |
   | Root Directory | `frontend` |
   | Build Command | `npm ci --omit=dev` |
   | Start Command | `npm start` |
   | Instance Type | Free（只作试看） |
   | Health Check Path（若出现） | `/api/site/status` |

4. **Environment → Add Environment Variable**：`API_HOST` = `0.0.0.0`，`CLCS_SOURCE` = `demo`。Render 会提供 `PORT`，不用自己填。
5. 点 **Deploy Web Service**。等 Deploy Logs 显示服务已启动，打开 Render 显示的 `https://你的名称.onrender.com`。
6. 在电话**关闭 Wi-Fi、使用移动数据**打开同一个 HTTPS 地址；再查看 `/teams`、`/members`、`/events` 和 `/about`。这就确认不需要同一个 Wi-Fi。

免费实例闲置后可能需要约一分钟唤醒，且重新部署、重启或休眠会丢失后台写入的本地资料。它只适合试看，不要在免费实例发布正式活动或保存真实会员资料。管理员密码在这一步留空，Admin 登录保持关闭。

## 4. 正式启用后台和真实会员资料

在 Render 将 Web Service 换成支持 Persistent Disk 的**付费计划**，然后添加磁盘：Mount Path 填 `/var/data`，容量从最小适合的档位开始。只有这个目录内的资料会在重新部署后保留。

在 **Environment** 设置以下变量（值在 Render 输入，不要放进 GitHub）：

| Key | Value |
| --- | --- |
| `API_HOST` | `0.0.0.0` |
| `CLCS_PRIVATE_DIR` | `/var/data` |
| `CLCS_ADMIN_PASSWORD` | 自己设定的独立强密码，至少 12 字符 |
| `CLCS_SOURCE` | `google` |
| `CLCS_SPREADSHEET_ID` | 你的 Google Sheet ID，不是整条链接 |
| `GOOGLE_APPLICATION_CREDENTIALS` | `/etc/secrets/google-service-account.json` |
| `CLCS_PUBLIC_STUDENT_NUMBERS` | `true` 显示公开 TP 号码；如不想公开，填 `false` |

在 **Environment → Secret Files → Add file**，文件名填 `google-service-account.json`，内容粘贴 Google Service Account 的**完整 JSON**。把对应的 Service Account email 以“查看者”权限加入 Google Sheet 的分享名单。不要把 JSON 或密码发到聊天、GitHub，或贴进网页前端代码。若暂时没有凭证，先保持 `CLCS_SOURCE=demo`，并暂时不要设置 Google 凭证。

保存环境变量并部署。确认：

1. `https://你的名称.onrender.com/api/site/status` 返回 JSON，`/api/leaderboard` 返回排名资料。
2. 打开 `/admin`，用 Render 中设置的密码登录；保存草稿后按**发布**。在另一台设备／手机重新打开页面确认修改已显示。
3. 重新部署一次，确认已发布内容还在。若消失，检查磁盘挂载路径与 `CLCS_PRIVATE_DIR` 是否一致。

旧电脑上的 `frontend/private/site-content.json`、会员工作簿或配置不会自动迁移到 Render；不要为迁移而放进 GitHub。先在新 Admin 重新录入或另行安排安全迁移。

## 5. 常见问题

- **Render 显示 No open ports**：检查是 Web Service，`API_HOST=0.0.0.0`，并让 `PORT` 使用 Render 提供的值。
- **页面可看但会员显示演示资料**：`CLCS_SOURCE` 仍是 `demo`，或 Google Sheet 凭证及分享权限未设置好。看 Render Logs 的具体错误。
- **管理员不能登入**：先检查至少 12 字符的 `CLCS_ADMIN_PASSWORD`，保存设置并重新部署。
- **新发布内容在重启后消失**：免费服务没有持久磁盘；正式网站需要付费服务、磁盘和 `CLCS_PRIVATE_DIR=/var/data`。
- **GitHub 拒绝 ZIP / 文件太大**：不要上传 ZIP 本身；使用 GitHub Desktop 提交解压后的文件夹。源码图片要保留，`dist` 和 `node_modules` 不要上传。

这份上线包没有创建 GitHub 仓库、Render 服务，也没有替你设置任何密码或 Google 凭证；完成第 2、3 步后才会出现可供手机访问的真实网址。
