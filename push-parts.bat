@echo off
echo ========================================================
echo Dang day tung phan len GitHub (nhanh main): B23DCCC040
echo ========================================================

echo.
echo [1/5] Dang day Phan 1 len main...
git push -u origin phan-1:main
timeout /t 2 /nobreak >nul

echo.
echo [2/5] Dang day Phan 2 len main...
git push origin phan-2:main
timeout /t 2 /nobreak >nul

echo.
echo [3/5] Dang day Phan 3 len main...
git push origin phan-3:main
timeout /t 2 /nobreak >nul

echo.
echo [4/5] Dang day Phan 4 len main...
git push origin phan-4:main
timeout /t 2 /nobreak >nul

echo.
echo [5/5] Dang day ban hoan thien len main va cac tags...
git push origin main
git push origin --tags

echo.
echo ========================================================
echo DA HOAN THANH DAY DU 4 PHAN LEN NHANH MAIN THANH CONG!
echo ========================================================
pause
