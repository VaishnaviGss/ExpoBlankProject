import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  onSnapshot,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import app from "./firebase";
export const db = getFirestore(app);
export async function setNewUser(user: any) {
  try {
    // console.log("app data:", app);
    // console.log("db data: ", db);
    await setDoc(doc(db, "usersdata", user.uid), {
      email: user.email,
    });
  } catch (error: any) {
    console.log("error creating the doc: ", error.message);
  }
}
export async function getAllUsers(user: any) {
  console.log("Called");
  const querystatement = query(
    collection(db, "usersdata")
    // where("email", "==", "vaishnavi@gmail.com")
  );
  //   const querystatement2 = query(collection(db, "usersdata"), limit(3));

  let querySnap = await getDocs(querystatement);
  //
  //   querySnap = await getDocs(querystatement2);
  //   console.log(
  //     "last visited data",
  //     querySnap.docs[querySnap.docs.length - 1].data()
  //   );
  //   querySnap.forEach((doc) => {
  //     console.log(doc.id, "==>", doc.data());
  //   });
}

export async function listenToCollections() {
  const unsub = onSnapshot(collection(db, "usersdata"), (snapShot) => {
    snapShot.docChanges().forEach((change) => {
      if (change.type == "added") {
        console.log("New User: ", change.doc.data());
      }
    });
  });
  unsub();
}
