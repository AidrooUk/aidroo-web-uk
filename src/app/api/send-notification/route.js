import admin from "firebase-admin";
import { NextResponse } from "next/server";

// Initialize Firebase Admin SDK only once
if (!admin.apps.length) {
 // eslint-disable-next-line @typescript-eslint/no-var-requires
 const serviceAccount = require("@/service-key.json");
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export async function POST(request) {
  const { token, title, message, link } = await request.json();

  if (!token ||!title ||!message) {
    return NextResponse.json({ success: false, error: "Missing required parameters" });
  }
  const payload = {
    token: token, // User's FCM token
    notification: {
      title: title,
      body: message,
    },
    webpush: link
      ? {
          fcmOptions: {
            link: link, 
          },
        }
      : undefined,
  };

  try {
    await admin.messaging().send(payload);
    return NextResponse.json({ success: true, message: "Notification sent!" });
  } catch (error) {
    console.error("Error sending notification: ", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}
