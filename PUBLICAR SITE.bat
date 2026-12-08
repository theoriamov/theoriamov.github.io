@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Publicando o portfolio em theoriamov.github.io ...
git add work.html assets/js/work.js assets/js/work-extras.js
git -c user.name="Pedro Anjos" -c user.email="pedroanjosterraa@gmail.com" commit -m "Portfolio EN organizado: 8 abas, sem videos repetidos"
git push origin main
echo.
echo Pronto. Em 1 a 3 minutos abre atualizado em:
echo https://theoriamov.github.io/work.html
pause
