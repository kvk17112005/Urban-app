Get-Content "$PSScriptRoot\.env" | Where-Object { $_ -match '=' -and $_ -notmatch '^#' } | ForEach-Object {
  $name, $value = $_ -split '=', 2
  [Environment]::SetEnvironmentVariable($name.Trim(), $value.Trim(), 'Process')
}
if ($env:DATABASE_URL -match '^postgresql://([^:]+):([^@]+)@([^/]+)/([^?]+)\?(.+)$') {
  $env:SPRING_DATASOURCE_USERNAME = $Matches[1]
  $env:SPRING_DATASOURCE_PASSWORD = $Matches[2]
  $env:SPRING_DATASOURCE_URL = "jdbc:postgresql://$($Matches[3])/$($Matches[4])?$($Matches[5])"
}
Set-Location "$PSScriptRoot\urban-spring"
& "$PSScriptRoot\urban-spring\mvnw.cmd" spring-boot:run
