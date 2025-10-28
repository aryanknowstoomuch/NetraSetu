@echo off
echo Starting NetraSetu Frontend Server...
cd frontend
npx -y http-server -p 3000 -c-1

