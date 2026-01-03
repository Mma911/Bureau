import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const INJECTED_JAVASCRIPT = `
  (function() {
    // تحسين التوافقية مع الأجهزة المحمولة
    document.addEventListener('touchmove', function(e) {
      if (e.target.closest('.modal')) {
        e.preventDefault();
      }
    }, false);
    
    // معالجة النقرات المزدوجة
    let lastTap = 0;
    document.addEventListener('touchend', function(e) {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;
      if (tapLength < 300 && tapLength > 0) {
        e.preventDefault();
      }
      lastTap = currentTime;
    }, false);
    
    // تحسين الأداء
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        console.log('App loaded on mobile');
      });
    }
  })();
  true;
`;

export default function App() {
  const webViewRef = useRef<WebView>(null);

  useEffect(() => {
    // يمكن إضافة منطق إضافي هنا لاحقاً
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1a5f7a"
        translucent={false}
      />
      <View style={styles.webViewContainer}>
        <WebView
          ref={webViewRef}
          source={{ uri: 'file:///android_asset/app.html' }}
          style={styles.webView}
          startInLoadingState={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          databaseEnabled={true}
          injectedJavaScript={INJECTED_JAVASCRIPT}
          scalePageToFit={true}
          scrollEnabled={true}
          bounces={false}
          overScrollMode="never"
          textZoom={100}
          onError={(error) => {
            console.error('WebView Error:', error);
          }}
          onMessage={(event) => {
            console.log('Message from WebView:', event.nativeEvent.data);
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a5f7a',
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  webView: {
    flex: 1,
  },
});
