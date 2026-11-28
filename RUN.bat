@echo off
cd /d "%~dp0"
set SPRING_PROFILES_ACTIVE=sqlserver
call .\mvnw.cmd spring-boot:run
pause
