@echo off
chcp 65001 >nul
title RUZGAR DEV STUDIO - Gelistirme Sunucusu
echo ========================================================
echo   RUZGAR DEV STUDIO - Yerel Sunucu Baslatiliyor...
echo   Tarayici adresi: http://localhost:5173/portfolio/
echo ========================================================
call npm run dev
pause
