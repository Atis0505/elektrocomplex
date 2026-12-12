import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';

const previewUrl = process.env.EXPO_PUBLIC_SITE_URL?.trim();

export default function App() {
  const webView = useRef(null);
  const [message, setMessage] = useState('');

  return (
    <View style={styles.screen}>
      <StatusBar style="light" backgroundColor="#07172c" />
      {previewUrl ? (
        <WebView
          ref={webView}
          source={{ uri: previewUrl }}
          style={styles.webView}
          javaScriptEnabled
          domStorageEnabled
          sharedCookiesEnabled
          originWhitelist={['http://*', 'https://*']}
          onLoadStart={() => setMessage('')}
          onLoadProgress={({ nativeEvent }) => {
            if (nativeEvent.progress < 1) setMessage('Betöltés…');
            else setMessage('');
          }}
          onError={() => setMessage('Nem érhető el az oldal. Ellenőrizd a kapcsolatot és a webcím beállítását.')}
          onHttpError={({ nativeEvent }) => setMessage(`A weboldal hibát jelzett (${nativeEvent.statusCode}).`)}
          allowsBackForwardNavigationGestures
          setSupportMultipleWindows={false}
        />
      ) : (
        <View style={styles.setup}>
          <Text style={styles.brand}>ELEKTROKOMPLEX</Text>
          <Text style={styles.title}>A telefonos előnézet beállítása</Text>
          <Text style={styles.body}>Másold a .env.example fájlt .env néven, és állítsd be benne a számítógéped helyi vagy ideiglenes HTTPS webcímét.</Text>
        </View>
      )}
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {previewUrl ? (
        <Pressable accessibilityLabel="Oldal újratöltése" onPress={() => webView.current?.reload()} style={styles.reload}>
          <Text style={styles.reloadText}>↻</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#07172c' },
  webView: { flex: 1, backgroundColor: '#07172c' },
  setup: { flex: 1, justifyContent: 'center', padding: 28 },
  brand: { color: '#46def2', fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: '#fff', fontSize: 25, fontWeight: '800', marginTop: 16 },
  body: { color: '#b5c5d5', fontSize: 15, lineHeight: 23, marginTop: 12 },
  message: { position: 'absolute', top: 48, left: 16, right: 68, color: '#fff', backgroundColor: '#07172cdd', padding: 9, borderRadius: 9, fontSize: 12, overflow: 'hidden' },
  reload: { position: 'absolute', top: 7, right: 10, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#07172ccc' },
  reloadText: { color: '#fff', fontSize: 25, lineHeight: 30 },
});