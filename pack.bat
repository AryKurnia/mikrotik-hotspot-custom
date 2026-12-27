@echo off
setlocal enabledelayedexpansion

rem Packaging script untuk Windows (CMD / PowerShell / klik ganda di Explorer)
rem Menyalin hanya file produksi siap upload ke folder hotspot/ router MikroTik.
set "ROOT_DIR=%~dp0"
set "DIST_DIR=%ROOT_DIR%dist"

if not exist "%ROOT_DIR%js\config.js" (
    echo Error: js\config.js tidak ditemukan!
    echo Salin dulu dari template:
    echo   copy js\config.example.js js\config.js
    echo Lalu sesuaikan data produksi Anda sebelum menjalankan pack.bat.
    call :maybe_pause
    exit /b 1
)

if exist "%DIST_DIR%" rmdir /s /q "%DIST_DIR%"
mkdir "%DIST_DIR%\css" "%DIST_DIR%\js" "%DIST_DIR%\img" "%DIST_DIR%\xml" >nul

rem File HTML, JSON, sistem RouterOS, dan favicon di root
for %%F in (
    login.html
    alogin.html
    status.html
    logout.html
    error.html
    radvert.html
    redirect.html
    rlogin.html
    api.json
    errors.txt
    md5.js
    favicon.ico
) do (
    if exist "%ROOT_DIR%%%F" copy /y "%ROOT_DIR%%%F" "%DIST_DIR%\" >nul
)

rem Folder xml\, css\, dan js\ produksi (tanpa config.example.js)
xcopy /e /i /q /y "%ROOT_DIR%xml\*" "%DIST_DIR%\xml\" >nul
xcopy /e /i /q /y "%ROOT_DIR%css\*" "%DIST_DIR%\css\" >nul
copy /y "%ROOT_DIR%js\config.js" "%DIST_DIR%\js\" >nul
copy /y "%ROOT_DIR%js\script.js" "%DIST_DIR%\js\" >nul
copy /y "%ROOT_DIR%js\errorMap.js" "%DIST_DIR%\js\" >nul

rem Folder img\ (hanya file langsung, otomatis skip subfolder screenshot\ dan qris-example.svg)
for %%I in ("%ROOT_DIR%img\*") do (
    if /i not "%%~nxI"=="qris-example.svg" (
        copy /y "%%~fI" "%DIST_DIR%\img\" >nul
    )
)

set "FILE_COUNT=0"
for /r "%DIST_DIR%" %%C in (*) do set /a FILE_COUNT+=1

echo Selesai! Paket produksi siap upload ke folder hotspot/ MikroTik:
echo   Lokasi : %DIST_DIR%
echo   File   : !FILE_COUNT! file

call :maybe_pause
exit /b 0

:maybe_pause
echo %CMDCMDLINE% | find /i "/c" >nul
if not errorlevel 1 pause
exit /b 0
