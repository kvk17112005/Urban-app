param([switch]$Stop, [string]$PostgresBin = $env:POSTGRES_BIN)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$local = Join-Path $root '.local'
$data = Join-Path $local 'postgres'
if (-not $PostgresBin) {
    $command = Get-Command pg_ctl.exe -ErrorAction SilentlyContinue
    if ($command) { $PostgresBin = Split-Path $command.Source -Parent }
    else {
        $service = Get-ItemProperty 'HKLM:/SYSTEM/CurrentControlSet/Services/postgresql-x64-*' -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($service.ImagePath -match '^"([^"]+pg_ctl.exe)"') { $PostgresBin = Split-Path $Matches[1] -Parent }
    }
}
if (-not $PostgresBin -or -not (Test-Path "$PostgresBin/pg_ctl.exe")) {
    throw 'Install PostgreSQL and set POSTGRES_BIN to its bin directory.'
}
if ($Stop) {
    & "$PostgresBin/pg_ctl.exe" -D $data -m fast stop
    exit $LASTEXITCODE
}
New-Item -ItemType Directory -Path $local -Force | Out-Null
$envFile = Join-Path (Split-Path $root -Parent) '.env'
if (-not (Test-Path "$data/PG_VERSION")) {
    if (Test-Path $envFile) { throw 'Existing .env found. Configure your database manually or move .env before creating an isolated local database.' }
    $password = [Guid]::NewGuid().ToString('N') + [Guid]::NewGuid().ToString('N')
    $pwFile = Join-Path $local 'init-password'
    try {
        Set-Content -LiteralPath $pwFile -Value $password -Encoding ASCII
        & "$PostgresBin/initdb.exe" -D $data -U urban --auth=scram-sha-256 --pwfile=$pwFile --encoding=UTF8 --locale=C
        if ($LASTEXITCODE -ne 0) { throw 'PostgreSQL initialization failed.' }
        @("PORT=3000", "SPRING_DATASOURCE_URL=jdbc:postgresql://127.0.0.1:55432/urban", "SPRING_DATASOURCE_USERNAME=urban", "SPRING_DATASOURCE_PASSWORD=$password") | Set-Content -LiteralPath $envFile -Encoding ASCII
    } finally {
        Remove-Item -LiteralPath $pwFile -Force -ErrorAction SilentlyContinue
    }
}
& "$PostgresBin/pg_ctl.exe" -D $data status *> $null
if ($LASTEXITCODE -ne 0) {
    & "$PostgresBin/pg_ctl.exe" -D $data -l "$local/postgres.log" -o '-h 127.0.0.1 -p 55432' -w start
    if ($LASTEXITCODE -ne 0) { throw 'PostgreSQL startup failed. See .local/postgres.log.' }
}
. "$PSScriptRoot/load-env.ps1"
$previousPassword = $env:PGPASSWORD
try {
    $env:PGPASSWORD = $env:SPRING_DATASOURCE_PASSWORD
    $exists = & "$PostgresBin/psql.exe" -h 127.0.0.1 -p 55432 -U urban -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='urban'"
    if ($LASTEXITCODE -ne 0) { throw 'Could not connect to the local database.' }
    if ($exists -ne '1') {
        & "$PostgresBin/createdb.exe" -h 127.0.0.1 -p 55432 -U urban urban
        if ($LASTEXITCODE -ne 0) { throw 'Could not create urban database.' }
    }
} finally { $env:PGPASSWORD = $previousPassword }
Write-Host 'Local PostgreSQL ready at 127.0.0.1:55432 (database: urban).'
