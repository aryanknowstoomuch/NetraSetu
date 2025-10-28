@echo off
echo Building NetraSetu Backend...
cd backend
call mvnw.cmd clean package -DskipTests
echo.
echo Build complete! JAR file created at: backend\target\netrasetu-1.0.0.jar
pause

