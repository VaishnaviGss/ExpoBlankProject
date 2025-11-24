import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Platform } from "react-native";
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});
export const initNotification = async () => {
  const requestPermission = await Notifications.getPermissionsAsync();
  if (requestPermission.status !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") {
      return false;
    }
  }
};
export async function setUpNotificationChannels() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("chat", {
      name: "chat",
      importance: Notifications.AndroidImportance.HIGH,
      sound: "default",
      vibrationPattern: [250, 250, 250],
      lightColor: "#ff231f7c",
    });

    await Notifications.setNotificationChannelAsync("updates", {
      name: "App Updates",
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: "default",
    });
  }
}
export const scheduleRemainder = async () => {
  console.log("executed");
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Fiteness App",
      body: "Its time to eat some healthy protien snack",
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 2,
      channelId: "updates",
    } as Notifications.TimeIntervalTriggerInput,
  });
};
