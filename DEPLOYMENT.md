# 🚀 TechReel AI — Production Deployment Guide

This guide provides step-by-step instructions to deploy **TechReel AI** to **GitHub** and **Render** (or any Node.js cloud platform).

---

## 📋 Prerequisites
- A [GitHub](https://github.com/) account.
- A [Render](https://render.com/) account (free tier works great).
- Git installed on your local machine.
- Node.js (v18+) installed.

---

## 🛠️ Step 1: Initialize Git & Push to GitHub

1. Open your terminal or PowerShell inside the project directory:
   ```bash
   cd c:\Users\kavya\OneDrive\Desktop\TechReel-AI
   ```

2. Initialize a Git repository (if not already initialized):
   ```bash
   git init
   ```

3. Stage and commit all project files:
   ```bash
   git add .
   git commit -m "feat: production-ready TechReel AI v2.5 with Express REST backend and cinematic UI"
   ```

4. Create a new repository on GitHub:
   - Go to [https://github.com/new](https://github.com/new)
   - Name the repository: `TechReel-AI`
   - Set visibility to **Public** (or Private)
   - Do **NOT** initialize with README or .gitignore (we already have them)
   - Click **Create repository**

5. Link your local repo to GitHub and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/TechReel-AI.git
   git push -u origin main
   ```
   *(Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username)*

---

## 🌐 Step 2: Deploy to Render (Web Service)

1. Log in to [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** in the top right and select **Web Service**.
3. Choose **Build and deploy from a Git repository** and click **Next**.
4. Connect your GitHub account (if not already connected) and select your `TechReel-AI` repository.
5. Configure the Web Service settings:
   - **Name**: `techreel-ai` (or any custom name)
   - **Region**: Choose the region closest to you (e.g., *Oregon (US West)* or *Frankfurt (EU)*)
   - **Branch**: `main`
   - **Root Directory**: *(leave blank)*
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start` (or `node server.js`)
   - **Instance Type**: `Free`

6. **Environment Variables**:
   Under the **Environment Variables** section, you can optionally verify:
   | Key | Value |
   | :--- | :--- |
   | `NODE_ENV` | `production` |
   *(Note: Render automatically injects `PORT` dynamically, which our `server.js` listens to via `process.env.PORT`)*

7. Click **Create Web Service**.

8. Render will now pull your repository, install dependencies with `npm install`, and start the service with `npm start`.
   - Once deployed, your site will be live at: `https://techreel-ai-xxxx.onrender.com`

---

## 🔍 Verification & Health Check

Once deployed, you can verify your deployment:
- **Web App**: Visit `https://<your-subdomain>.onrender.com/`
- **Health Check API**: Visit `https://<your-subdomain>.onrender.com/api/health`
- **Recommendations API**: Visit `https://<your-subdomain>.onrender.com/api/recommendations`

---

## 📦 Project Architecture Summary

```
TechReel-AI/
├── .env.example          # Environment variables template
├── .gitignore            # Git exclusion rules (node_modules, .env, etc.)
├── package.json          # Production dependencies & start script
├── server.js             # Express REST API & static asset server
├── index.html            # Single-page cinematic discovery interface
├── style.css             # Glassmorphic deep-space aesthetic design system
├── script.js             # Interactive constellation, shaders, & API client
├── DEPLOYMENT.md         # Deployment instructions
└── assets/
    └── README.md         # Pitch guide & system documentation
```
