"use client";
import Notfound from "@/components/Notfound";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { useState } from "react";
import { IoIosNotifications } from "react-icons/io";
import ForwardedFaRegEdit from "./ForwardRef";
import ProfileEditDialog from "./ProfileEditDialog";
import ReviewAndProfileCreateDialog from "./ReviewAndProfileCreateDialog";
import SendNotificationDialog from "./SendNotificationDialog";

export default function ProfileTable({ profiles, isExit }) {
  const [currentProfile, setCurrentProfile] = useState(null);

  const { currentUser } = useAuth();

  if (profiles.length === 0) return <Notfound />;
  console.log(profiles);
  // Function to handle dialog open
  const handleOpen = (profile) => {
    setCurrentProfile(profile);
  };

  return (
    <div>
      <div className="w-[80vw] md:w-[900px] overflow-hidden overflow-x-auto space-y-6 border rounded-md">
        <Table className=" w-fit table-auto">
          <TableHeader className="w-full h-14 text-sm">
            <TableRow className="">
              <TableHead className=" text-gray-700 font-medium  ">
                Profile Name
              </TableHead>
              <TableHead className="  text-gray-700 font-medium">
                Category
              </TableHead>
              <TableHead className="  text-gray-700 font-medium">
                Country
              </TableHead>
              <TableHead className="  text-gray-700 font-medium">
                Status
              </TableHead>
              <TableHead className="  text-gray-700 font-medium">
                Verified
              </TableHead>
              <TableHead className="  text-gray-700 font-medium   gap-x-2">
                Top Guaranteed
              </TableHead>
              {(currentUser?.role == "admin" ||
                currentUser?.role == "editor") && (
                <TableHead className="  text-gray-700 font-medium">
                  Action
                </TableHead>
              )}
              {(currentUser?.role == "admin" ||
                currentUser?.role == "reviewer") && (
                <TableHead className="  text-gray-700 font-medium">
                  Write Review
                </TableHead>
              )}
              {currentUser?.role == "admin" && (
                <TableHead className="  text-gray-700 font-medium">
                  Send notification
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {profiles.map((profile) => {
              console.log(profile);
              return (
                <TableRow key={profile.email}>
                  <TableCell>
                    {currentUser?.role === "admin" ? (
                      <Link
                        href={`/business_profile?username=${profile.username}`}
                      >
                        {profile?.businessProfile?.businessName}
                      </Link>
                    ) : (
                      profile?.businessProfile?.businessName
                    )}
                  </TableCell>

                  <TableCell className="font-medium">
                    {profile?.businessProfile?.category}
                  </TableCell>
                  <TableCell>{profile?.addresses?.country}</TableCell>
                  <TableCell>
                    {profile?.businessProfile?.status === "pending" ? (
                      <Badge className="bg-red-300">
                        {profile?.businessProfile?.status}
                      </Badge>
                    ) : (
                      <Badge>{profile?.businessProfile?.status}</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Checkbox
                      className="h-6 w-6"
                      checked={profile?.businessProfile?.verified}
                      disabled
                    />
                  </TableCell>
                  <TableCell>
                    <div className="h-14 flex items-center gap-6">
                      <Checkbox
                        className="h-6 w-6"
                        checked={profile?.businessProfile?.top}
                        disabled
                      />
                      <Checkbox
                        className="h-6 w-6"
                        checked={profile?.businessProfile?.guaranteed}
                        disabled
                      />
                    </div>
                  </TableCell>

                  {(currentUser?.role == "admin" ||
                    currentUser?.role == "editor") && (
                    <TableCell>
                      <Dialog
                        onOpenChange={(open) =>
                          open && handleOpen(profile.username)
                        }
                      >
                        <DialogTrigger asChild>
                          <div>
                            <ForwardedFaRegEdit className="  cursor-pointer" />
                          </div>
                        </DialogTrigger>
                        <ProfileEditDialog
                          username={profile.username}
                          fcmToken={profile.fcmToken}
                          currentStatus={profile?.businessProfile?.status}
                          currentVerified={profile?.businessProfile?.verified}
                          currentTop={profile?.businessProfile?.top}
                          currentGuaranteed={
                            profile?.businessProfile?.guaranteed
                          }
                        />
                      </Dialog>
                    </TableCell>
                  )}

                  {(currentUser?.role == "admin" ||
                    currentUser?.role == "reviewer" ||
                    currentUser?.role == "editor") && (
                    <TableCell>
                      <Dialog
                        onOpenChange={(open) => open && handleOpen(profile)}
                      >
                        <DialogTrigger asChild>
                          <Button variant="outline">Write</Button>
                        </DialogTrigger>
                        {currentProfile && (
                          <ReviewAndProfileCreateDialog
                            profile={currentProfile}
                            isExit={isExit}
                          />
                        )}
                      </Dialog>
                    </TableCell>
                  )}
                  {(currentUser?.role == "admin" ||
                    currentUser?.role == "editor") && (
                    <TableCell>
                      <Dialog
                        onOpenChange={(open) =>
                          open && handleOpen(profile.username)
                        }
                      >
                        <DialogTrigger asChild>
                          <div>
                            <IoIosNotifications
                              size={30}
                              className="text-primary_color cursor-pointer"
                            />
                          </div>
                        </DialogTrigger>
                        <SendNotificationDialog fcmToken={profile.fcmToken} />
                      </Dialog>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
