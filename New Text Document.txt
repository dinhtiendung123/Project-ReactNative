Write-Host "🔄 Xoá thư mục node_modules và lock file..."
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json, yarn.lock

Write-Host "📦 Cài lại dependencies..."
npm install   # hoặc yarn install nếu bạn dùng yarn

Write-Host "🧹 Xoá cache Metro bundler..."
npx react-native start --reset-cache

Write-Host "🧹 Clean Android build..."
cd android
.\gradlew clean
cd ..

Write-Host "📱 Gỡ app cũ trên Android (nếu có)..."
adb uninstall com.tênproject -ErrorAction SilentlyContinue

Write-Host "🚀 Build lại project..."
npx react-native run-android
# Nếu muốn chạy iOS trên Mac, bỏ comment dòng sau
# npx react-native run-ios

Write-Host "✅ Hoàn tất reset dự án React Native!"
