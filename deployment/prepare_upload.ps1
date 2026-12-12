$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$sourceRoot = Join-Path $projectRoot 'code_base'
$targetRoot = Join-Path $PSScriptRoot 'rackhost_upload'
New-Item -ItemType Directory -Force -Path $targetRoot | Out-Null
foreach ($name in @('private/config.php','private/config.local.php')) { $stale=Join-Path $targetRoot $name; if(Test-Path -LiteralPath $stale){Remove-Item -LiteralPath $stale -Force} }
Get-ChildItem -LiteralPath $sourceRoot -File -Recurse | ForEach-Object {
  $relative=$_.FullName.Substring($sourceRoot.Length).TrimStart('\')
  if($relative -match '^private\\config(\.local)?\.php$|.*\.sqlite.*$'){return}
  $destination=Join-Path $targetRoot $relative
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $destination) | Out-Null
  Copy-Item -LiteralPath $_.FullName -Destination $destination -Force
}
Write-Host "FTP csomag elkészült: $targetRoot"
Write-Host 'A private/config.local.php fájlt külön másold fel, a mintát töltsd ki saját adatokkal.'
