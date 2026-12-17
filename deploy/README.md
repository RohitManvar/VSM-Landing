# Deploying the iVSM landing page (`ivsm.faberinfinite.com`)

Same pattern as LFD Cloud: a push to `production` runs GitHub Actions →
build → SSH to the VPS → `deploy/deploy.sh`, which rebuilds the `vsm-landing`
compose stack (nginx serving the static build) on `127.0.0.1:3120`.
Full port/stack table and DNS steps: VSM 4.0 repo, `deploy/README.md`.

## 1. DNS (Hostinger hPanel)
`A` record `ivsm` → VPS IP (same IP as `app.lfdcloud`).

## 2. GitHub secrets (Settings → Secrets and variables → Actions)
`VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` — same values as the LFD-Cloud repo.

## 3. On the VPS (once)

```bash
git clone https://github.com/RohitManvar/VSM-Landing.git /root/apps/vsm-landing
cd /root/apps/vsm-landing && git checkout production
# optional: .env.prod with VITE_SITE_URL / VITE_APP_URL / VITE_SALES_EMAIL
bash deploy/deploy.sh

cp deploy/nginx-vsm-landing.conf /etc/nginx/sites-available/ivsm.faberinfinite.com
ln -s ../sites-available/ivsm.faberinfinite.com /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
certbot --nginx -d ivsm.faberinfinite.com
```

(If the repo is private, clone over SSH with a read-only deploy key.)

## 4. Deploys from then on

```bash
git checkout production && git merge main && git push origin production
```
