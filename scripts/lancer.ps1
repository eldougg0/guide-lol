# Lanceur du guide LoL (appele par lancer.bat et Lore.bat).
# 1. met le guide a jour (git pull) si possible ;
# 2. demarre le petit serveur local s'il ne tourne pas deja ;
# 3. ouvre la page dans le navigateur par defaut.
$ErrorActionPreference = 'SilentlyContinue'
$racine = Split-Path -Parent $PSScriptRoot
Set-Location $racine
$page = if ($args.Count -gt 0) { $args[0] } else { '' }
# Un serveur d'un AUTRE dossier (ancienne copie du guide) peut deja occuper le port 8000 :
# on cherche un port libre ou un serveur qui sert bien CE dossier.
function EtatPort($port) {
  try {
    $r = Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:$port/index.html" -TimeoutSec 1
    $d = [uri]::UnescapeDataString([string]$r.Headers['X-Guide-Dossier'])
    if ($d -and ((Resolve-Path $d).Path.TrimEnd('\') -eq (Resolve-Path $racine).Path.TrimEnd('\'))) { return 'nous' }
    return 'autre'
  } catch { return 'libre' }
}

if (Get-Command git) {
  Write-Host 'Mise a jour du guide...'
  $env:GIT_TERMINAL_PROMPT = '0'
  git pull --ff-only -q 2>$null
  if ($LASTEXITCODE -eq 0) { Write-Host 'Guide a jour.' } else { Write-Host 'Mise a jour impossible pour le moment : on ouvre la version deja presente.' }
}

$port = 0
foreach ($p in 8000..8010) {
  $e = EtatPort $p
  if ($e -eq 'nous') { $port = $p; break }
  if ($e -eq 'libre') {
    if (-not (Get-Command node)) {
      Write-Host "Node.js n'est pas installe : telecharge-le sur https://nodejs.org puis relance."
      Read-Host 'Appuie sur Entree pour fermer'
      exit 1
    }
    if ($p -ne 8000) { Write-Host "Le port 8000 est pris par une autre copie du guide : on utilise le port $p." }
    Write-Host 'Demarrage du serveur local (fenetre reduite dans la barre des taches)...'
    $env:PORT = "$p"
    Start-Process -FilePath 'node' -ArgumentList 'serve.mjs' -WorkingDirectory $racine -WindowStyle Minimized
    for ($i = 0; $i -lt 40 -and (EtatPort $p) -ne 'nous'; $i++) { Start-Sleep -Milliseconds 250 }
    $port = $p; break
  }
}
if ($port -eq 0) { Write-Host 'Aucun port libre entre 8000 et 8010.'; Read-Host 'Appuie sur Entree pour fermer'; exit 1 }
$url = "http://127.0.0.1:$port/$page"

Start-Process $url
