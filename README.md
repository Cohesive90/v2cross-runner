# V2CROSS runner

这个仓库只放 GitHub Actions 工作流和 Cloudflare Worker 代码，**不保存订阅文件、来源清单或密钥**。

- 私有源码仓库：`Cohesive90/-649499494`
- 私有数据仓库：`Cohesive90/v2cross-sub-data`
- 定时更新在公开仓库运行，Actions 免费；私有仓库只保存源码和数据。

需要配置的 GitHub Secrets：

- `MAIN_REPO_DEPLOY_KEY`：读取私有源码仓库的 Deploy Key
- `DATA_REPO_DEPLOY_KEY`：写入私有数据仓库的 Deploy Key
- `CLOUDFLARE_API_TOKEN`：Cloudflare Workers 部署令牌
- `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 账户 ID
- `DATA_REPO_READ_TOKEN`：只读私有数据仓库的 GitHub Token
- `SECRET_PATH`：Worker URL 的随机路径密钥

工作流：

- `update-sub.yml`：生成并更新私有数据仓库的 `data` 分支
- `deploy-worker.yml`：部署 Cloudflare Worker，并设置 Worker 的 `GITHUB_TOKEN`、`SECRET_PATH`

## Age 加密订阅（推荐，无需域名）

公开的 `subscriptions` 分支只保存 Age 加密后的文件；没有 Age 私钥无法读取。

主订阅：

```text
https://cdn.jsdelivr.net/gh/Cohesive90/v2cross-runner@subscriptions/clash.yaml.age
```

测速订阅：

```text
https://cdn.jsdelivr.net/gh/Cohesive90/v2cross-runner@subscriptions/clash-fast.yaml.age
```

分享链接：

```text
https://cdn.jsdelivr.net/gh/Cohesive90/v2cross-runner@subscriptions/sub.txt.age
```

在 FlClash 配置页的“Age 私钥”栏填入 `AGE-SECRET-KEY-...` 私钥即可解密。

