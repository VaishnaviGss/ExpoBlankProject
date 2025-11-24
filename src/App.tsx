import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import {
  initNotification,
  scheduleRemainder,
  setUpNotificationChannels,
} from "./lib/Notifications/index";
import { scheduleNotificationAsync } from "expo-notifications";
import * as Notifications from "expo-notifications";
import CameraComponent from "./components/CameraComponent";
export default function App() {
  // useEffect(() => {
  //   initNotification();
  //   scheduleRemainder();
  //   setUpNotificationChannels();

  //   const subscription = Notifications.addNotificationReceivedListener(
  //     (notification) => {
  //       console.log("Channel:", notification.request.identifier);
  //     }
  //   );
  //   return () => subscription.remove();
  // }, []);
  return (
    <View style={styles.container}>
      <CameraComponent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
