import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { ThemeContext } from '../context/ThemeContext';

export default function ScreenViewer({ screenData }) {
  const { isDarkMode } = useContext(ThemeContext);
  
  const htmlContent = isDarkMode 
    ? (screenData.dark || screenData.light) 
    : (screenData.light || screenData.dark);

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
