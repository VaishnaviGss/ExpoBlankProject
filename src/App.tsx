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
import RegisterScreen from "./components/Register";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/authentication";
import LoginScreen from "./components/Login";
import { listenToCollections } from "./firebase/db";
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
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("user is logged in");
      } else {
        console.log("user logged out");
      }
    });
    return unsubscribe;
  }, []);
  useEffect(() => {
    listenToCollections();
  }, []);
  return (
    <View style={styles.container}>
      {/* <CameraComponent /> */}
      <RegisterScreen />
      <LoginScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
