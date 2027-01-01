$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$launcher = Join-Path $root 'run-spring.ps1'
$logs = Join-Path (Split-Path $root -Parent) '.local'
New-Item -ItemType Directory -Path $logs -Force | Out-Null
$process = Start-Process powershell.exe -WindowStyle Hidden -PassThru -WorkingDirectory $root -ArgumentList @(
    '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $launcher + '"')
) -RedirectStandardOutput "$logs/spring.log" -RedirectStandardError "$logs/spring-error.log"
$process.Id | Set-Content "$logs/spring.pid"
