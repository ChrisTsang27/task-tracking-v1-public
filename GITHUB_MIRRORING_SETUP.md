# GitHub Repository Mirroring Setup

This guide explains how to set up automated mirroring from your private repository to a public repository using GitHub Actions.

## 🎯 Overview

The mirroring workflow allows you to:
- Develop privately in your current repository
- Mirror to a public repository when ready
- Maintain full git history and branches
- Control when and how the mirroring happens

## 📋 Prerequisites

1. **Private Repository**: `ChrisTsang27/task-tracking-v1-private` (✅ Already set up)
2. **Public Repository**: Create a new public repository on GitHub
3. **Personal Access Token**: Generate a token with repository permissions

## 🚀 Setup Steps

### Step 1: Create Public Repository

1. Go to GitHub and create a new **public** repository
2. Recommended name: `task-tracking-v1` or `task-management-app`
3. **Important**: Do NOT initialize with README, .gitignore, or license
4. Keep it completely empty for the initial mirror

### Step 2: Generate Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Set expiration (recommend 1 year)
4. Select scopes:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `public_repo` (Access public repositories)
5. Generate and **copy the token** (you won't see it again!)

### Step 3: Configure Repository Secrets

In your **private repository** (`task-tracking-v1-private`):

1. Go to Settings → Secrets and variables → Actions
2. Add these repository secrets:

| Secret Name | Value | Example |
|-------------|-------|----------|
| `PUBLIC_REPO_TOKEN` | Your personal access token | `ghp_xxxxxxxxxxxx` |
| `PUBLIC_REPO_OWNER` | Your GitHub username | `ChrisTsang27` |
| `PUBLIC_REPO_NAME` | Public repository name | `task-tracking-v1` |

### Step 4: Test the Workflow

1. Go to Actions tab in your private repository
2. Find "Mirror to Public Repository" workflow
3. Click "Run workflow"
4. Choose options:
   - **Force push**: `false` (for first run, use `true`)
5. Click "Run workflow"

## 🔄 Usage

### Manual Mirroring (Recommended)

```bash
# When you're ready to update the public repository:
1. Go to Actions tab in private repo
2. Select "Mirror to Public Repository"
3. Click "Run workflow"
4. Choose force_push option if needed
```

### Automatic Mirroring (Optional)

To enable automatic mirroring on every push:

1. Edit `.github/workflows/mirror-to-public.yml`
2. Uncomment these lines:
   ```yaml
   push:
     branches:
       - master
       - main
   ```

## ⚠️ Important Notes

### Security Considerations
- **Never commit sensitive data** to the private repository
- **Review code** before mirroring to public
- **Environment variables** in `.env` files are already gitignored
- **API keys and secrets** should only be in repository secrets

### Force Push vs Normal Push
- **Normal Push**: Adds new commits to public repository
- **Force Push**: Completely overwrites public repository (use for first mirror or major restructuring)

### Troubleshooting

**Error: "Repository not found"**
- Check `PUBLIC_REPO_OWNER` and `PUBLIC_REPO_NAME` secrets
- Ensure public repository exists and is accessible

**Error: "Permission denied"**
- Verify `PUBLIC_REPO_TOKEN` has correct permissions
- Check token hasn't expired

**Error: "Non-fast-forward"**
- Use force push option if public repository has conflicting history

## 📁 What Gets Mirrored

✅ **Included**:
- All source code and components
- Documentation files
- Configuration files
- Git history and branches
- Tags and releases

❌ **Excluded** (via .gitignore):
- `node_modules/`
- `.env` files
- Build artifacts
- IDE-specific files

## 🎉 Benefits

- **Private Development**: Keep work-in-progress private
- **Public Showcase**: Share polished versions publicly
- **Version Control**: Maintain separate public/private histories if needed
- **Automated Process**: No manual git commands required
- **Flexible Timing**: Mirror when YOU decide

---

**Next Steps**: Create your public repository and configure the secrets to start mirroring!