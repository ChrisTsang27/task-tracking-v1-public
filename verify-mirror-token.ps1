# Quick MIRROR_TOKEN Verification Script
# This script helps verify if your MIRROR_TOKEN is properly configured

param(
    [Parameter(Mandatory=$true)]
    [string]$Token
)

Write-Host "🔍 Verifying MIRROR_TOKEN configuration..." -ForegroundColor Cyan
Write-Host ""

# Test 1: Check if public repository exists and is accessible
Write-Host "📋 Test 1: Checking public repository access..." -ForegroundColor Yellow
try {
    $headers = @{
        'Authorization' = "token $Token"
        'Accept' = 'application/vnd.github.v3+json'
    }
    
    $response = Invoke-RestMethod -Uri "https://api.github.com/repos/ChrisTsang27/task-tracking-v1-public" -Headers $headers -Method Get
    Write-Host "✅ Public repository exists and is accessible" -ForegroundColor Green
    Write-Host "   Repository: $($response.full_name)" -ForegroundColor White
    Write-Host "   Visibility: $($response.visibility)" -ForegroundColor White
}
catch {
    if ($_.Exception.Response.StatusCode -eq 404) {
        Write-Host "❌ Public repository not found" -ForegroundColor Red
        Write-Host "   Please create: https://github.com/ChrisTsang27/task-tracking-v1-public" -ForegroundColor Yellow
        exit 1
    }
    else {
        Write-Host "❌ Cannot access public repository" -ForegroundColor Red
        Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
        exit 1
    }
}

# Test 2: Check token permissions
Write-Host "📋 Test 2: Checking token permissions..." -ForegroundColor Yellow
try {
    $headers = @{
        'Authorization' = "token $Token"
        'Accept' = 'application/vnd.github.v3+json'
    }
    
    $response = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $headers -Method Get
    $scopes = $response.PSObject.Properties['X-OAuth-Scopes']
    
    if ($scopes -and $scopes.Value -match 'repo') {
        Write-Host "✅ Token has 'repo' scope" -ForegroundColor Green
    }
    else {
        Write-Host "❌ Token missing 'repo' scope" -ForegroundColor Red
        Write-Host "   Please update your token permissions" -ForegroundColor Yellow
        exit 1
    }
}
catch {
    Write-Host "❌ Failed to verify token permissions" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Test 3: Test git push access (dry run)
Write-Host "📋 Test 3: Testing git push access..." -ForegroundColor Yellow
$TestRemote = "verify-$(Get-Date -Format 'yyyyMMddHHmmss')"

try {
    # Add test remote
    git remote add $TestRemote "https://x-access-token:$Token@github.com/ChrisTsang27/task-tracking-v1-public.git" 2>$null
    
    # Get current branch
    $currentBranch = git branch --show-current
    
    # Test push access (dry run)
    $pushResult = git push $TestRemote "${currentBranch}:${currentBranch}" --dry-run 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Git push access confirmed" -ForegroundColor Green
    }
    else {
        Write-Host "❌ Git push access denied" -ForegroundColor Red
        Write-Host "   Error: $pushResult" -ForegroundColor Red
        exit 1
    }
    
    # Clean up
    git remote remove $TestRemote 2>$null
}
catch {
    Write-Host "❌ Failed to test git access" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 All tests passed! Your MIRROR_TOKEN is properly configured." -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Update your repository's MIRROR_TOKEN secret with this token" -ForegroundColor White
Write-Host "   2. Run the GitHub Actions workflow: 'Mirror to Public Repository'" -ForegroundColor White
Write-Host "   3. Set 'Force push' to 'true' for the first run" -ForegroundColor White
Write-Host "   4. Monitor the workflow logs for success" -ForegroundColor White

Write-Host ""
Write-Host "🔗 Workflow URL: https://github.com/ChrisTsang27/task-tracking-v1-private/actions" -ForegroundColor Cyan