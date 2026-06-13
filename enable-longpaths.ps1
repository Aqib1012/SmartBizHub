Start-Process cmd -ArgumentList '/c reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f' -Verb RunAs -Wait
Write-Host "Long paths enabled. Please restart your terminal and run npm install again."
