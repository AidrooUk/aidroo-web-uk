"use client";
import { useState } from "react";

export default function AdminDashboard() {
  const [notificationData, setNotificationData] = useState({
    title: "",
    message: "",
    link: "",
    token: "", // Enter the FCM token of the target user
  });

  const sendNotification = async () => {
    const response = await fetch("/api/send-notification", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(notificationData),
    });

    const data = await response.json();
    if (data.success) {
      console.log("Notification sent!");
    } else {
      console.log("Error sending notification:", data.error);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <h1>Admin Dashboard - Send Push Notification</h1>
      <input
        type="text"
        placeholder="Title"
        value={notificationData.title}
        onChange={(e) => setNotificationData({ ...notificationData, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Message"
        value={notificationData.message}
        onChange={(e) => setNotificationData({ ...notificationData, message: e.target.value })}
      />
      <input
        type="text"
        placeholder="Link"
        value={notificationData.link}
        onChange={(e) => setNotificationData({ ...notificationData, link: e.target.value })}
      />
      <input
        type="text"
        placeholder="User Token"
        value={notificationData.token}
        onChange={(e) => setNotificationData({ ...notificationData, token: e.target.value })}
      />
      <button onClick={sendNotification}>Send Notification</button>
    </div>
  );
}
