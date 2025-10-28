@echo off
echo Compiling TypeScript to JavaScript...
cd frontend
call tsc
echo.
echo Compilation complete! JavaScript file created: frontend\script.js
pause

