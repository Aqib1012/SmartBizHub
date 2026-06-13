$src = "C:\Users\Aqib Walayat\Desktop\Smart-Biz-Solution\SmartBiz-Hub-Web\smartbiz-hub-web"
$dst = "C:\sb"

$items = @("package.json","tsconfig.json","next.config.ts","postcss.config.mjs","eslint.config.mjs","next-env.d.ts","app","public")

foreach ($item in $items) {
    $s = Join-Path $src $item
    if (Test-Path $s) {
        Copy-Item -Path $s -Destination $dst -Recurse -Force
        Write-Host "Copied: $item"
    }
}
Write-Host "All files copied to $dst"
