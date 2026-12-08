# OpenIM Domestic Official Website

Chinese-language official website for OpenIM, built with Next.js and React.

## Development

```bash
pnpm install
pnpm dev
```

Create a local `.env.local` from `.env.example` when deployment-specific values are needed.

## Docker 部署

服务器需要 Docker Engine 和 Docker Compose v2。使用多阶段构建和 Next.js standalone，容器以非 root 用户运行，无需在服务器额外安装 Node.js 或 pnpm。

以后更新并启动服务时，在仓库根目录执行：

```bash
./deploy.sh
```

脚本会先执行 `git pull --ff-only`，再执行 `docker compose up -d --build`。

```bash
cp .env.example .env
# 编辑 .env，设置官网域名、站点验证信息和邮件服务配置
docker compose up -d --build
docker compose ps
docker compose logs -f --tail=100 website
```

默认仅在服务器本机开放 `http://127.0.0.1:3000`，交给宿主机 Nginx 代理。可通过 `.env` 的 `SITE_PORT` 修改端口。

- `NEXT_PUBLIC_SITE_URL`：正式官网的完整地址，例如 `https://www.openim.io`。
- `GOOGLE_SITE_VERIFICATION`、`BAIDU_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`：可选的站点验证信息。
- `RESEND_API_KEY`、`NOTIFICATION_EMAIL`：邮件接口配置。上线前还需在 Resend 验证发件域名，并将 `app/api/contact/route.ts` 中的测试发件地址替换为已验证地址。
- `GITHUB_TOKEN`：可选，用于运行时 GitHub 数据更新。构建期间使用未认证请求，失败时使用项目中的备用数据。

域名和站点验证信息在构建时写入页面，修改后需要重新执行 `docker compose up -d --build`。密钥仅通过容器环境变量注入，所有本地 `.env` 文件均排除在镜像构建上下文之外；Compose 读取 `.env`，不会自动读取 `.env.local`。

在宿主机 Nginx 对应的 `server` 配置块中添加以下内容，并按实际环境配置域名和 HTTPS 证书：

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
}
```

```bash
sudo nginx -t
sudo systemctl reload nginx
curl -I http://127.0.0.1:3000
```

后续更新代码后，执行 `docker compose up -d --build` 重建并替换容器；停止服务使用 `docker compose down`。容器已配置自动重启和健康检查，健康检查失败可通过 `docker compose ps` 查看（Docker 不会仅因 unhealthy 自动重启）。GitHub/Bilibili 数据请求需要服务器能访问对应外部 API。
