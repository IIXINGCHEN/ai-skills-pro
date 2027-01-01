$ErrorActionPreference = 'Stop'
& node (Join-Path $PSScriptRoot 'link-skills.mjs') @args
exit $LASTEXITCODE
