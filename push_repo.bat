@echo off

rem Create README with title
echo # MVP_for_connecting >> README.md

rem Initialize git repository
git init

rem Add README and commit
git add README.md
git commit -m "first commit"

rem Set main branch
git branch -M main

rem Add remote origin
git remote add origin https://github.com/reziepaul066-cell/MVP_for_connecting.git

rem Push to GitHub
git push -u origin main
