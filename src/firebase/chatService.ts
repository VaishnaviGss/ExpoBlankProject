import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "./db";

export const createChatRoom = async (participants: any[]) => {
  const docRef = doc(collection(db, "chats"));
  await setDoc(docRef, { participants, createdAt: serverTimestamp() });
  return docRef.id;
};
export const sendMessage = async (
  chatId: string,
  senderId: string,
  text: string
) => {
  await addDoc(collection(db, "chats", chatId, "messages"), {
    text,
    senderId,
    createdAt: serverTimestamp(),
  });
};
