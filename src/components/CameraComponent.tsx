import { Alert, Button, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { CameraType, CameraView, Camera } from "expo-camera";
import CheckBox from "@react-native-community/checkbox";

const CameraComponent = () => {
  const [facing, setFacing] = useState<CameraType>("front");
  const [falshMode, setFlashMode] = useState<CameraType>();
  const cameraRef = useRef(null);
  const [hasPermission, setHasPermission] = useState(null);
  const [isSelected, setIsSelected] = useState(false);
  
  async function takePicture() {
    if (cameraRef.current) {
    }
  }
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Camera permission is required");
      }
    })();
  }, []);
  return (
    <View style={styles.container}>
      <CheckBox
        value={isSelected}
        onValueChange={(value) => {
          console.log("value  :", value);
          setIsSelected(value);
        }}
      ></CheckBox>
      <Text>{isSelected ? "Checked" : "UnChecked"}</Text>
    </View>
  );
};

export default CameraComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
