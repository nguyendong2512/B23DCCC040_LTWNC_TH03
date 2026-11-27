@echo off
echo ========================================================
echo Dang day tung phan len GitHub: B23DCCC040_LTWNC_TH03
echo ========================================================

echo.
echo [1/5] Dang day Phan 1 len master...
git push -u origin phan-1:master
timeout /t 2 /nobreak >nul

echo.
echo [2/5] Dang day Phan 2 len master...
git push origin phan-2:master
timeout /t 2 /nobreak >nul

echo.
echo [3/5] Dang day Phan 3 len master...
git push origin phan-3:master
timeout /t 2 /nobreak >nul

echo.
echo [4/5] Dang day Phan 4 len master...
git push origin phan-4:master
timeout /t 2 /nobreak >nul

echo.
echo [5/5] Dang day ban hoan thien HEAD va cac tags...
git push origin master
git push origin --tags

echo.
echo ========================================================
echo DA HOAN THANH DAY DU 4 PHAN LEN GITHUB THANH CONG!
echo ========================================================
pause
