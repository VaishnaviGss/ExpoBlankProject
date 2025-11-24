import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { CameraType, CameraView } from "expo-camera";

const CameraComponent = () => {
  const [facing, setFacing] = useState<CameraType>("front");
  const [falshMode, setFlashMode] = useState<CameraType>();
  const cameraRef = useRef(null);
  const [hasPermission, setHasPermission] = useState(null);
  useEffect(() => {}, []);
  return (
    <View style={{ flex: 1 }}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
    </View>
  );
};

export default CameraComponent;

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
});
