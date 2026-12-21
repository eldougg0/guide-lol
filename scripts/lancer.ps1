# Lanceur du guide LoL (appele par lancer.bat et Lore.bat).
# 1. met le guide a jour (git pull) si possible ;
# 2. demarre le petit serveur local s'il ne tourne pas deja ;
# 3. ouvre la page dans le navigateur par defaut.
$ErrorActionPreference = 'SilentlyContinue'
$racine = Split-Path -Parent $PSScriptRoot
Set-Location $racine
$page = if ($args.Count -gt 0) { $args[0] } else { '' }
$url = "http://127.0.0.1:8000/$page"

function ServeurPret {
  try { Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:8000/index.html' -TimeoutSec 1 | Out-Null; return $true } catch { return $false }
}

if (Get-Command git) {
  Write-Host 'Mise a jour du guide...'
  $env:GIT_TERMINAL_PROMPT = '0'
  git pull --ff-only -q 2>$null
  if ($LASTEXITCODE -eq 0) { Write-Host 'Guide a jour.' } else { Write-Host 'Mise a jour impossible pour le moment : on ouvre la version deja presente.' }
}

if (-not (ServeurPret)) {
  if (-not (Get-Command node)) {
    Write-Host "Node.js n'est pas installe : telecharge-le sur https://nodejs.org puis relance."
    Read-Host 'Appuie sur Entree pour fermer'
    exit 1
  }
  Write-Host 'Demarrage du serveur local (fenetre reduite dans la barre des taches)...'
  Start-Process -FilePath 'node' -ArgumentList 'serve.mjs' -WorkingDirectory $racine -WindowStyle Minimized
  for ($i = 0; $i -lt 40 -and -not (ServeurPret); $i++) { Start-Sleep -Milliseconds 250 }
}

Start-Process $url
