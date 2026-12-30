param([string]$BaseUrl = 'http://127.0.0.1:5173')
$ErrorActionPreference = 'Stop'
$health = Invoke-RestMethod "$BaseUrl/api/health"
if (-not $health.ok -or $health.database -ne 'connected') { throw 'Database health check failed.' }
$public = Invoke-RestMethod "$BaseUrl/api/state"
if ($public.state.products.Count -ne 4) { throw 'Expected four seeded products.' }
foreach ($account in @(
    @{role='customer'; email='customer@urban.app'; password='Customer@2026'},
    @{role='store'; email='store@urban.app'; password='Store@2026'},
    @{role='rider'; email='rider@urban.app'; password='Rider@2026'},
    @{role='admin'; email='admin@urban.app'; password='UrbanAdmin@2026'}
)) {
    $session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
    $body = @{email=$account.email; password=$account.password} | ConvertTo-Json
    $login = Invoke-RestMethod "$BaseUrl/api/auth/login" -Method Post -ContentType 'application/json' -Body $body -WebSession $session
    if ($login.user.role -ne $account.role) { throw "Login failed for $($account.role)." }
    $me = Invoke-RestMethod "$BaseUrl/api/auth/me" -WebSession $session
    if ($me.user.email -ne $account.email) { throw 'Session was not retained.' }
    $state = Invoke-RestMethod "$BaseUrl/api/state" -WebSession $session
    if ($state.user.role -ne $account.role) { throw 'Authenticated state check failed.' }
    $null = Invoke-RestMethod "$BaseUrl/api/auth/logout" -Method Post -WebSession $session
    $loggedOut = Invoke-RestMethod "$BaseUrl/api/auth/me" -WebSession $session
    if ($null -ne $loggedOut.user) { throw 'Logout failed.' }
    Write-Host "$($account.role): login, session, state and logout passed."
}
Write-Host 'Health, seeded catalogue and all four demo accounts passed.'
