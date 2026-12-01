@echo off
cd /d "%~dp0"
rem Serves the game to every device on the same Wi-Fi. The addresses to open are printed below.
node serve.mjs 5174 lan
