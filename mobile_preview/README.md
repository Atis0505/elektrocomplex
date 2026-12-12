# Expo Go mobile preview

This small Expo app wraps the existing Elektrokomplex website in a native WebView. It does not duplicate the website UI.

## Start on the same Wi-Fi

1. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_SITE_URL` to your computer's LAN address, for example `http://192.168.0.105:8021`.
2. In a PowerShell terminal from the repository root, start the website with the sample config and read-only protection:

   ```powershell
   Set-Location .\code_base
   $env:ELEKTRO_CONFIG_FILE="$PWD\private\config.example.php"
   $env:ELEKTRO_PREVIEW_READONLY="1"
   php -S 0.0.0.0:8021 -t . router.php
   ```

3. In a second terminal:

   ```powershell
   Set-Location .\mobile_preview
   npx expo start --lan
   ```

4. Connect your phone to the same Wi-Fi and scan the Expo QR code with Expo Go. If Windows Firewall asks, allow the local development connection on the private network only.

## View from another network

Both the Expo Metro server and the website URL must be reachable by the phone. Expo's `--tunnel` exposes Metro only; it does not tunnel the PHP website. The website therefore also needs a temporary HTTPS tunnel or a hosted preview URL. The read-only flag prevents booking and quote POST submissions. Do not expose a development server publicly until the temporary URL is approved.

The WebView reload button reloads the website. `react-native-webview` is included in Expo Go according to Expo's current documentation.