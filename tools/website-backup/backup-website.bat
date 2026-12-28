@echo off
setlocal
set "DIR=C:\website-backup"
set "URL=https://github.com/ZiyaoZzz/Dragon_Phoenix_Acupuncture/archive/refs/heads/react-version.zip"
if not exist "%DIR%" mkdir "%DIR%"
if /i not "%~f0"=="%DIR%\backup-website.bat" copy /y "%~f0" "%DIR%\backup-website.bat" >nul
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set "D=%%i"
set "OUT=%DIR%\website-%D%.zip"
curl.exe -fL --retry 3 -o "%OUT%.tmp" "%URL%" || goto fail
tar.exe -tf "%OUT%.tmp" >nul || goto fail
move /y "%OUT%.tmp" "%OUT%" >nul || goto fail
echo %D% OK>>"%DIR%\backup-log.txt"
if "%~1"=="auto" exit /b 0
schtasks /create /f /tn "DragonPhoenix website backup" /tr "%DIR%\backup-website.bat auto" /sc weekly /d SAT /st 09:00
if errorlevel 1 (echo Backup saved, but the weekly schedule was NOT created.) else (echo Backup saved. Weekly schedule: Saturday 9:00 AM.)
pause
exit /b 0
:fail
del "%OUT%.tmp" 2>nul
echo %D% FAILED>>"%DIR%\backup-log.txt"
echo Backup FAILED. Check the internet connection.
if not "%~1"=="auto" pause
exit /b 1
