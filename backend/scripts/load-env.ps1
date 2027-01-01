$envFile = Join-Path (Split-Path (Split-Path $PSScriptRoot -Parent) -Parent) '.env'
if (Test-Path -LiteralPath $envFile) {
    Get-Content -LiteralPath $envFile | ForEach-Object {
        if ($_ -match '^\s*([^#=\s]+)\s*=(.*)$') {
            [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2].Trim().Trim('"').Trim("'"), 'Process')
        }
    }
}
if (-not $env:SPRING_DATASOURCE_URL -and $env:DATABASE_URL) {
    $uri = [Uri]$env:DATABASE_URL
    $credentials = $uri.UserInfo -split ':', 2
    if ($credentials.Count -ne 2) { throw 'DATABASE_URL must include a username and password.' }
    $env:SPRING_DATASOURCE_USERNAME = [Uri]::UnescapeDataString($credentials[0])
    $env:SPRING_DATASOURCE_PASSWORD = [Uri]::UnescapeDataString($credentials[1])
    $dbPort = if ($uri.Port -gt 0) { $uri.Port } else { 5432 }
    $env:SPRING_DATASOURCE_URL = "jdbc:postgresql://$($uri.Host):$dbPort$($uri.AbsolutePath)$($uri.Query)"
}
if (-not $env:SPRING_DATASOURCE_URL) {
    throw 'Database configuration missing. Run npm run db:start or configure .env using .env.example.'
}
