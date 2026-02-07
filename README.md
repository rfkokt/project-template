# 🚀 Next.js Auto-Deploy Template

Template Next.js dengan **auto-deploy** menggunakan GitHub Actions + WatchTower.

## ✨ Features

- ✅ Next.js 15 dengan React 19
- ✅ Docker multi-stage build
- ✅ GitHub Actions auto-build & push ke GHCR
- ✅ WatchTower auto-pull & update
- ✅ Zero manual deployment

---

## 📋 Prerequisites

1. **GitHub account** (rfkokt)
2. **GitHub Container Registry** (ghcr.io) - otomatis aktif
3. **WatchTower** sudah running di Contabo ✅
4. **Portainer** dengan stack `rdev-infra` ✅

---

## 🚀 Quick Start

### Step 1: Create GitHub Repo

```bash
# Via GitHub UI: Create new repo → "project-template"
# Atau via gh CLI:
gh repo create project-template --public --source=. --remote=origin --push
```

### Step 2: Push to GitHub

```bash
cd /root/.openclaw/workspace/project-template
git init
git add .
git commit -m "Initial commit: Next.js template with auto-deploy"
git branch -M main
git remote add origin git@github.com:rfkokt/project-template.git
git push -u origin main
```

### Step 3: Verify GitHub Actions

1. Buka: `https://github.com/rfkokt/project-template/actions`
2. Tunggu workflow selesai (~2-3 menit)
3. Cek image di: `https://github.com/rfkokt/project-template/pkgs/container/project-template`

### Step 4: Tambah ke `rdev-infra`

Edit `/root/.openclaw/workspace/rdev-infra/docker-compose.yml`:

```yaml
services:
  # ... existing services ...
  
  # === PROJECT TEMPLATE ===
  project-template:
    image: ghcr.io/rfkokt/project-template:latest
    container_name: project-template
    restart: always
    ports:
      - "100.104.78.91:3015:3000"
```

Push ke GitHub:

```bash
cd /root/.openclaw/workspace/rdev-infra
git add docker-compose.yml
git commit -m "Add project-template"
git push
```

### Step 5: Update Stack di Portainer

1. Buka Portainer: `http://100.104.78.91:9000`
2. Stacks → `rdev-infra`
3. Klik **"Update the stack"**
4. Deploy

### Step 6: Verify Deploy

```bash
# Cek container
ssh kern@100.104.78.91 "docker ps | grep project-template"

# Test access
curl http://100.104.78.91:3015
```

---

## 🔄 Workflow (Future Updates)

Setiap kode berubah:

```
1. Edit code di src/app/page.tsx
2. git commit && git push
3. GitHub Actions auto-build (2-3 menit)
4. WatchTower auto-pull (max 5 menit)
5. Container updated ✅
```

**Zero manual intervention!**

---

## 📁 Project Structure

```
project-template/
├── .github/workflows/
│   └── deploy.yml          # Auto-build & push ke GHCR
├── src/
│   └── app/
│       ├── layout.tsx
│       └── page.tsx        # Main page
├── Dockerfile              # Multi-stage build
├── next.config.js          # Standalone output
├── package.json            # Dependencies
└── README.md               # This file
```

---

## 🔧 Customize

### Change Port

Edit `rdev-infra/docker-compose.yml`:
```yaml
ports:
  - "100.104.78.91:CUSTOM_PORT:3000"
```

### Change Environment Variables

```yaml
environment:
  - NODE_ENV=production
  - API_URL=${API_URL}
```

---

## 📊 Monitoring

### Cek GitHub Actions
```
https://github.com/rfkokt/project-template/actions
```

### Cek Image di GHCR
```
https://github.com/rfkokt/project-template/pkgs/container/project-template
```

### Cek Container di Contabo
```bash
ssh kern@100.104.78.91 "docker logs project-template"
```

---

## 🆚 Comparison

| Deployment Method | Code Update | Config Update |
|-------------------|-------------|---------------|
| **Manual** | ❌ Manual | ❌ Manual |
| **This Template** | ✅ Auto (GA+WT) | ⚠️ Manual (Portainer) |

---

## 🎯 Tips

1. **First deploy** selalu via Portainer (manual)
2. **Code updates** = 100% auto (git push → done)
3. **Config updates** = update docker-compose.yml → Portainer

---

## 📝 License

MIT

---

Made with ❤️ by KERN
