# Debug Token Scopes Script
# This script provides detailed information about token scopes

param(
    [Parameter(Mandatory=$true)]
    [string]$Token
)

Write-Host "🔍 Debugging token scopes..." -ForegroundColor Cyan
Write-Host ""

try {
    $headers = @{
        'Authorization' = "token $Token"
        'Accept' = 'application/vnd.github.v3+json'
    }
    
    # Make request and capture response headers
    $response = Invoke-WebRequest -Uri "https://api.github.com/user" -Headers $headers -Method Get
    
    Write-Host "📋 Token Information:" -ForegroundColor Yellow
    Write-Host "   Token: $($Token.Substring(0,8))..." -ForegroundColor White
    
    # Check for scope headers
    $scopeHeader = $response.Headers['X-OAuth-Scopes']
    $acceptedScopesHeader = $response.Headers['X-Accepted-OAuth-Scopes']
    
    Write-Host "📋 OAuth Scopes:" -ForegroundColor Yellow
    if ($scopeHeader) {
        Write-Host "   Current Scopes: $scopeHeader" -ForegroundColor White
        
        # Check for repo scope
        if ($scopeHeader -match 'repo') {
            Write-Host "   ✅ 'repo' scope found" -ForegroundColor Green
        } else {
            Write-Host "   ❌ 'repo' scope missing" -ForegroundColor Red
        }
        
        # Check for workflow scope
        if ($scopeHeader -match 'workflow') {
            Write-Host "   ✅ 'workflow' scope found" -ForegroundColor Green
        } else {
            Write-Host "   ❌ 'workflow' scope missing" -ForegroundColor Red
        }
    } else {
        Write-Host "   ❌ No scope information found in headers" -ForegroundColor Red
    }
    
    if ($acceptedScopesHeader) {
        Write-Host "   Accepted Scopes: $acceptedScopesHeader" -ForegroundColor Gray
    }
    
    Write-Host ""
    Write-Host "📋 All Response Headers:" -ForegroundColor Yellow
    foreach ($header in $response.Headers.GetEnumerator()) {
        if ($header.Key -like "*OAuth*" -or $header.Key -like "*scope*") {
            Write-Host "   $($header.Key): $($header.Value)" -ForegroundColor White
        }
    }
    
    # Test repository access
    Write-Host ""
    Write-Host "📋 Testing Repository Access:" -ForegroundColor Yellow
    try {
        $repoResponse = Invoke-WebRequest -Uri "https://api.github.com/repos/ChrisTsang27/task-tracking-v1-public" -Headers $headers -Method Get
        Write-Host "   ✅ Can access public repository" -ForegroundColor Green
    } catch {
        Write-Host "   ❌ Cannot access repository: $($_.Exception.Message)" -ForegroundColor Red
    }
    
} catch {
    Write-Host "❌ Error checking token: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   Status Code: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "💡 If 'repo' scope is missing despite being selected:" -ForegroundColor Cyan
Write-Host "   1. The token may not have been generated with the scope" -ForegroundColor White
Write-Host "   2. Try creating a completely new token" -ForegroundColor White
Write-Host "   3. Ensure you click 'Generate token' after selecting scopes" -ForegroundColor White