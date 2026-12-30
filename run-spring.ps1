$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/scripts/load-env.ps1"
Push-Location "$PSScriptRoot/urban-spring"
try {
    if (Get-Command mvn.cmd -ErrorAction SilentlyContinue) {
        & mvn.cmd spring-boot:run
    } else {
        & ./mvnw.cmd spring-boot:run
    }
    exit $LASTEXITCODE
} finally {
    Pop-Location
}
