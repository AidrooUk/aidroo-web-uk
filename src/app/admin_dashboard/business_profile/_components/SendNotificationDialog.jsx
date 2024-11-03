"use client";
import { Button } from "@/components/ui/button";
import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function SendNotificationDialog({ fcmToken }) {
  const [notificationData, setNotificationData] = useState({
    title: "",
    message: "",
    link: "",
    token: fcmToken, // Enter the FCM token of the target user
  });

  const sendNotification = async (e) => {
    e.preventDefault();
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
      setNotificationData({
        title: "",
        message: "",
        link: "",
        token: fcmToken, // Enter the FCM token of the target user
      });
    } else {
      console.log("Error sending notification:", data.error);
    }
  };

  return (
    <DialogContent>
      <DialogTitle></DialogTitle>
      <div className="space-y-4">
        <div className="flex flex-col gap-8">
          <h1>Admin Dashboard - Send Push Notification</h1>
          <form onSubmit={sendNotification}>
            <Input
              type="text"
              placeholder="Title"
              value={notificationData.title}
              onChange={(e) =>
                setNotificationData({
                  ...notificationData,
                  title: e.target.value,
                })
              }
              required
            />
            <Input
              type="text"
              placeholder="Message"
              value={notificationData.message}
              onChange={(e) =>
                setNotificationData({
                  ...notificationData,
                  message: e.target.value,
                })
              }
              required
            />
            <Input
              type="text"
              placeholder="Link"
              value={notificationData.link}
              onChange={(e) =>
                setNotificationData({
                  ...notificationData,
                  link: e.target.value,
                })
              }
            />

            <Button type="submit" variant="hover">
              Send Notification
            </Button>
          </form>
        </div>
        {/* {error && <div className="text-red-500 ">{error}</div>}
        <Button onClick={handleUpdate} disabled={loading}>
          {loading ? <Spinner /> : "Update Profile"}
        </Button>
        {currentUser?.role === "admin" && (
          <Button onClick={handleDelete} disabled={loading}>
            {deleteLoading ? <Spinner /> : "Delete Profile"}
          </Button>
        )} */}
      </div>
    </DialogContent>
  );
}
