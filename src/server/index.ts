import { Hono } from "hono";
import { initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

const app = new Hono<{ Bindings: Env; Variables: { db: Firestore } }>();

let firebaseApp: FirebaseApp | null = null;

app.use("/api/*", async (c, next) => {
  const { APIKEY, AUTHDOMAIN, PROJECTID, STORAGEBUCKET, MESSAGINGSENDERID, APPID } = c.env;

  if (!APIKEY || !AUTHDOMAIN || !PROJECTID || !STORAGEBUCKET || !MESSAGINGSENDERID || !APPID) {
    throw new Error("Missing Firebase environment variables for Firestore initialization.");
  }

  if (!firebaseApp) {
    firebaseApp = initializeApp(
      {
        apiKey: APIKEY,
        authDomain: AUTHDOMAIN,
        projectId: PROJECTID,
        storageBucket: STORAGEBUCKET,
        messagingSenderId: MESSAGINGSENDERID,
        appId: APPID,
      },
      "hono-firestore-template"
    );
  }  

  c.set("db", getFirestore(firebaseApp));
  await next();
});

app.get("/api/hello", (c) => {
  const db = c.get("db");

  return c.json({
    message: "Hello from Hono",
    firestoreReady: Boolean(db),
  });
});

export default app;