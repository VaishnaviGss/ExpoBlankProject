import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import app from "./firebase";
import { getAllUsers, setNewUser } from "./db";
export const auth = getAuth(app);

export async function registerUser(email: string, password: string) {
  try {
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredentials.user;
    // console.log(user);
    setNewUser(userCredentials.user);
  } catch (error: any) {
    console.log(error.message);
  }
}
export async function login(email: string, password: string) {
  try {
    await signInWithEmailAndPassword(auth, email, password).then(
      (userCredentials) => {
        // console.log("Logged in details: ", userCredentials.user);
        getAllUsers(userCredentials.user);
      }
    );
  } catch (error: any) {
    console.log("Log in error:", error.message);
  }
}
export async function logout() {
  console.log("logout");
  await signOut(auth);
}
