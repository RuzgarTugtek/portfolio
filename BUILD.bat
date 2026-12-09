@echo off
chcp 65001 >nul
title RUZGAR DEV STUDIO - Production Build
echo ========================================================
echo   RUZGAR DEV STUDIO - TypeScript Kontrolu ve Derleme
echo ========================================================
call npm run build
if %errorlevel% neq 0 (
    echo [HATA] Derleme basarisiz oldu. Yukaridaki TypeScript/Vite hatalarini kontrol edin.
    pause
    exit /b 1
)
echo.
echo [BASARILI] Yayina hazir dosyalar "dist" klasorune olusturuldu.
pause
