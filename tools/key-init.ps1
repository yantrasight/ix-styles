# One-time: make the ix-styles signing key. The private half goes straight into a Windows DPAPI file that only this user on this PC
# can open. It is never printed, never written in clear, never committed.
$ErrorActionPreference = 'Stop'
$id = 'ix-styles-2'; $dir = Join-Path $env:USERPROFILE '.ix-styles'; $file = Join-Path $dir "$id.key.dpapi"
if (Test-Path $file) { throw "$file already exists. Rotating a key means a new id; do not overwrite." }
New-Item -ItemType Directory -Force $dir | Out-Null
Set-Location (Split-Path $PSScriptRoot -Parent)
$pem = (& node tools/make-key.mjs $id) -join "`n"
if (-not $pem.Contains('PRIVATE KEY')) { throw 'key generation failed' }
ConvertTo-SecureString $pem -AsPlainText -Force | ConvertFrom-SecureString | Set-Content -Encoding ascii $file
$pem = $null; [GC]::Collect()
icacls $file /inheritance:r /grant:r "$($env:USERNAME):(R,W)" | Out-Null
Write-Host "Key stored in $file (DPAPI). Public key: keys/$id.pub.pem"
