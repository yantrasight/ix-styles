# Publish ix-styles from this PC, no GitHub Actions: validate, test, build and sign the index with the DPAPI-held key, verify it,
# build the offline seed and gallery, then force-push the built site to the gh-pages branch (GitHub Pages serves that branch).
# Run on a clean checkout of main after a merge:  powershell -File tools/publish.ps1
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
$id = 'ix-styles-2'; $keyFile = Join-Path $env:USERPROFILE ".ix-styles\$id.key.dpapi"
if (-not (Test-Path $keyFile)) { throw "No signing key at $keyFile. Run tools/key-init.ps1 once." }
if ((git branch --show-current) -ne 'main') { throw 'Publish from main.' }
if (git status --porcelain) { throw 'Working tree is not clean.' }
node tools/validate.mjs; if ($LASTEXITCODE) { throw 'validate failed' }
node tools/test.mjs; if ($LASTEXITCODE) { throw 'tests failed' }
$sec = Get-Content $keyFile | ConvertTo-SecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
try {
  $env:IX_STYLES_SIGNING_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  node tools/build-index.mjs; if ($LASTEXITCODE) { throw 'index failed' }
} finally { Remove-Item Env:IX_STYLES_SIGNING_KEY -ErrorAction SilentlyContinue; [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
node tools/verify-index.mjs . "keys/$id.pub.pem"; if ($LASTEXITCODE) { throw 'verify failed' }
node tools/build-seed.mjs; node tools/build-readme.mjs; node tools/build-gallery.mjs
$site = Join-Path ([IO.Path]::GetTempPath()) ('ix-styles-site-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory $site | Out-Null
foreach ($f in 'index.json','index.json.sig','seed.json','categories.json','picks.json') { Copy-Item $f $site }
Copy-Item gallery.html (Join-Path $site 'index.html'); Copy-Item styles (Join-Path $site 'styles') -Recurse; Copy-Item keys (Join-Path $site 'keys') -Recurse; Copy-Item fonts (Join-Path $site 'fonts') -Recurse
Copy-Item AGENTS.md, README.md, LICENSE $site; New-Item -ItemType File (Join-Path $site '.nojekyll') | Out-Null
$origin = git remote get-url origin; $short = git rev-parse --short HEAD
Push-Location $site
try { git init -q -b gh-pages; git add -A; git commit -q -m "Publish $short"; git push -q -f $origin gh-pages } finally { Pop-Location }
Remove-Item $site -Recurse -Force
Write-Host 'Published to the gh-pages branch.'
