import { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();

  const [barcodeDecoded, setBarcodeDecoded] = useState<string>("");

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Loading...</Text>
      </View>
    );
  }

  if (!permission.granted)
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          We need your permission to use the camera
        </Text>
        <Button onPress={requestPermission} title="Grant permission" />
      </View>
    );

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ["ean13", "ean8"] }}
        onBarcodeScanned={(result) => {
          setBarcodeDecoded(result.data);
        }}
        videoQuality="720p"
      />
      <View style={styles.textView}>
        <Text style={styles.text}>{barcodeDecoded.toString()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },

  textView: {
    display: "flex",
    width: "100%",
    position: "absolute",
    top: 32,
    alignItems: "center",
  },

  text: {
    color: "white",
    backgroundColor: "black",
    fontSize: 32,
    textAlign: "center",
  },

  camera: {
    flex: 1,
  },
});
