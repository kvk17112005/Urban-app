$root = $PSScriptRoot
$tomcat = Join-Path $root "apache-tomcat-10.1.63"
$project = Join-Path $root "urban-spring"

Get-Content (Join-Path $root ".env") | Where-Object { $_ -match '=' -and $_ -notmatch '^#' } | ForEach-Object {
  $name, $value = $_ -split '=', 2
  [Environment]::SetEnvironmentVariable($name.Trim(), $value.Trim(), 'Process')
}

if ($env:DATABASE_URL -match '^postgresql://([^:]+):([^@]+)@([^/]+)/([^?]+)\?(.+)$') {
  $env:SPRING_DATASOURCE_USERNAME = $Matches[1]
  $env:SPRING_DATASOURCE_PASSWORD = $Matches[2]
  $env:SPRING_DATASOURCE_URL = "jdbc:postgresql://$($Matches[3])/$($Matches[4])?$($Matches[5])"
}

$javaHome = & "$project\mvnw.cmd" help:evaluate -Dexpression=java.home -q -DforceStdout 2>$null
if (-not $javaHome -or -not (Test-Path $javaHome)) { $javaHome = "C:\Program Files\Java\jdk-25.0.2" }
$env:JAVA_HOME = $javaHome

Set-Location $project
& "$project\mvnw.cmd" clean package -DskipTests
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$war = Join-Path $project "target\urban-0.0.1-SNAPSHOT.war"
Copy-Item $war (Join-Path $tomcat "webapps\ROOT.war") -Force

Set-Location (Join-Path $tomcat "bin")
& ".\startup.bat"
