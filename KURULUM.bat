@echo off
chcp 65001 >nul
title RUZGAR DEV STUDIO - Bagimlilik Kurulumu
echo ========================================================
echo   RUZGAR DEV STUDIO - Paket Kurulumu (npm install)
echo ========================================================
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [HATA] Node.js / npm bulunamadi! Lutfen https://nodejs.org adresinden LTS surumunu kurun.
    pause
    exit /b 1
)
call npm install
if %errorlevel% neq 0 (
    echo [HATA] Kurulum sirasinda bir sorun olustu.
    pause
    exit /b 1
)
echo.
echo [BASARILI] Tum bagimliliklar kuruldu. BASLAT.bat dosyasini calistirabilirsiniz.
pause
