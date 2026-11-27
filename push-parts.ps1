Write-Host "========================================================" -ForegroundColor Yellow
Write-Host "Dang day tung phan len GitHub (nhanh main): B23DCCC040" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Yellow

Write-Host "`n>>> [1/5] Dang day Phan 1 len main..." -ForegroundColor Cyan
git push -u origin phan-1:main
Start-Sleep -Seconds 2

Write-Host "`n>>> [2/5] Dang day Phan 2 len main..." -ForegroundColor Cyan
git push origin phan-2:main
Start-Sleep -Seconds 2

Write-Host "`n>>> [3/5] Dang day Phan 3 len main..." -ForegroundColor Cyan
git push origin phan-3:main
Start-Sleep -Seconds 2

Write-Host "`n>>> [4/5] Dang day Phan 4 len main..." -ForegroundColor Cyan
git push origin phan-4:main
Start-Sleep -Seconds 2

Write-Host "`n>>> [5/5] Dang day ban hoan thien len main va cac tags..." -ForegroundColor Cyan
git push origin main
git push origin --tags

Write-Host "`n========================================================" -ForegroundColor Green
Write-Host "DA HOAN THANH DAY DU 4 PHAN LEN NHANH MAIN THANH CONG!" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Green
