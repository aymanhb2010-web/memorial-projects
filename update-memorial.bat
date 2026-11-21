@echo off
cd /d "D:\Eng\ok"
set /p msg="Enter update description (or press Enter for default): "
if "%msg%"=="" set msg="Update memorial projects"
git add .
git commit -m "%msg%"
git push
pause
