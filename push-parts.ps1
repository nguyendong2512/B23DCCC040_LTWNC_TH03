# Script day tung phan len GitHub cho bai thuc hanh B23DCCC040_LTWNC_TH03
Write-Host ">>> Dang day Phan 1 len master..." -ForegroundColor Cyan
git push -u origin phan-1:master
Start-Sleep -Seconds 2

Write-Host ">>> Dang day Phan 2 len master..." -ForegroundColor Cyan
git push origin phan-2:master
Start-Sleep -Seconds 2

Write-Host ">>> Dang day Phan 3 len master..." -ForegroundColor Cyan
git push origin phan-3:master
Start-Sleep -Seconds 2

Write-Host ">>> Dang day Phan 4 len master..." -ForegroundColor Cyan
git push origin phan-4:master
Start-Sleep -Seconds 2

Write-Host ">>> Dang day ban hoan thien HEAD va tags len GitHub..." -ForegroundColor Cyan
git push origin master
git push origin --tags

Write-Host ">>> Hoan thanh day toan bo 4 phan len GitHub thanh cong!" -ForegroundColor Green
