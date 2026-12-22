@echo off
rem Ouvre LoL Anything sur ton iPhone (meme Wi-Fi que ce PC).
chcp 65001 >nul
cd /d "%~dp0"
title LoL Anything - iPhone
where git >nul 2>nul && (set GIT_TERMINAL_PROMPT=0& git pull --ff-only -q 2>nul)
where node >nul 2>nul || (echo Node.js n est pas installe : telecharge-le sur https://nodejs.org puis relance.& pause & exit /b 1)
set HOST=0.0.0.0
set PORT=8080
node serve.mjs
pause
