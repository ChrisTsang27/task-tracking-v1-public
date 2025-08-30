# GitHub Actions Mirror Troubleshooting Guide

## Common Issues and Solutions

### 1. Repository Secrets Configuration

The workflow requires three repository secrets to be configured in your **private repository**:

#### Required Secrets:
- `PUBLIC_REPO_TOKEN` - Personal Access Token with repo permissions
- `PUBLIC_REPO_OWNER` - Your GitHub username (ChrisTsang27)
- `PUBLIC_REPO_NAME` - Public repository name (task-tracking-v1-public)

#### How to Configure Secrets:
1. Go to your private repository: https://github.com/ChrisTsang27/task-tracking-v1-private
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** for each:

**PUBLIC_REPO_TOKEN:**
- Name: `PUBLIC_REPO_TOKEN`
- Value: Your Personal Access Token (classic)
- To create: GitHub Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token
- Required permissions: `repo` (Full control of private repositories)

**PUBLIC_REPO_OWNER:**
- Name: `PUBLIC_REPO_OWNER`
- Value: `ChrisTsang27`

**PUBLIC_REPO_NAME:**
- Name: `PUBLIC_REPO_NAME`
- Value: `task-tracking-v1-public`

### 2. Token Permissions

Ensure your Personal Access Token has:
- ✅ `repo` - Full control of private repositories
- ✅ `workflow` - Update GitHub Action workflows (if needed)

### 3. Public Repository Setup

Make sure:
- Public repository exists: https://github.com/ChrisTsang27/task-tracking-v1-public
- You have write access to the public repository
- The repository can be empty (workflow will initialize it)

### 4. Running the Workflow

1. Go to **Actions** tab in your private repository
2. Select **Mirror to Public Repository** workflow
3. Click **Run workflow**
4. Set **Force push** to `true` for the first run
5. Click **Run workflow**

### 5. Debugging Steps

If the workflow fails:
1. Check the "Debug secrets and setup" step output
2. Verify all three secrets are properly set
3. Ensure the token has correct permissions
4. Check if the public repository URL is accessible

### 6. Alternative Manual Approach

If automated workflow continues to fail, you can manually mirror:

```bash
# Add public repo as remote
git remote add public https://github.com/ChrisTsang27/task-tracking-v1-public.git

# Push to public repo (first time with force)
git push public master:master --force

# For subsequent updates
git push public master:master
```

### 7. Common Error Messages

**"PUBLIC_REPO_TOKEN is not set or empty"**
- Solution: Configure the PUBLIC_REPO_TOKEN secret

**"Authentication failed"**
- Solution: Regenerate Personal Access Token with correct permissions

**"Repository not found"**
- Solution: Check PUBLIC_REPO_OWNER and PUBLIC_REPO_NAME values

**"Permission denied"**
- Solution: Ensure token has repo permissions and you own both repositories