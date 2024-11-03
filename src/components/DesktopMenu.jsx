/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
"use client";
import messageIconjson from "@/asserts/jsonfile/messageicon4.json";
import f from "@/asserts/jsonfile/notificationnew.json";
import { font16, font18 } from "@/constant";

import {
  
  logo,
  myorder,
  myprofile,
 
  singoutIcon,
  unclaimed,
  user,
  userdashboard,
  verifiedIcon,
} from "@/exportImage";
import { useAuth } from "@/hooks/useAuth";
 
import Image from "next/image";
import Link from "next/link";
 
 
import IconImage from "./IconImage/IconImage";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export default function DesktopMenu() {
  

  const { currentUser, logout } = useAuth();

  return (
    <div className=" h-[72px] place-content-center  ">
      <div className="flex justify-between  md:px-14 ">
        {/* logo */}
        <div className=" w-full    ">
          <Link href="/">
            <Image
              src={logo}
              alt="aidroo logo image"
              
              className="h-10"
            />
          </Link>
        </div>

      
 

          {currentUser?.username && 
        <div className=" w-full flex-1 pr-4   ">
            
           
              {/* <div className="hover:bg-[#1e56ad] w-11   rounded-sm cursor-pointer">
                <Lottie
                  animationData={messageIconjson}
                  autoPlay={false} // Do not autoplay, control via ref
                  // Control loop based on prop
                  className="w-full"
                />
              </div>
              <div className="hover:bg-[#1e56ad]   rounded-sm cursor-pointer w-12 p-1">
                <Lottie
                  animationData={f}
                  autoPlay={false} // Do not autoplay, control via ref
                  // Control loop based on prop
                />
              </div> */}
              <Popover>
                <PopoverTrigger>
                  <Avatar>
                    <AvatarImage
                      src={currentUser?.profile.profileThumb}
                      alt="profile pic"
                    />
                    <AvatarFallback>
                      <IconImage src={user} />
                    </AvatarFallback>
                  </Avatar>
                </PopoverTrigger>
                <PopoverContent className=" mt-3 min-w-52 ">
                  <div className="bg-[#002A64] p-4 flex items-center gap-4 rounded-t-md ">
                    {/* <TitleNameAndVerified
                      title={""}
                      verified={currentUser.ve}
                      isShown={false}
                      personalVerified={false}
                    /> */}
                    <div className="text-white flex gap-4   ">
                      <div>
                        <h1 className={`${font18}`}>
                          {currentUser?.profile?.businessName ||
                            currentUser?.profile?.fullName}
                        </h1>
                        <p className="text-sm">@{currentUser?.username}</p>
                      </div>

                      {currentUser.verified && (
                        <IconImage src={verifiedIcon} size={28} />
                      )}
                      {!currentUser.verified && (
                        <IconImage src={unclaimed} size={20} className="mt-1" />
                      )}
                      {/* <IconImage src={ver} /> */}
                    </div>

                 
                  </div>
                  {currentUser.role === "admin" && (
                    <div className="flex flex-col     space-y-3 p-4 ">
                      <span className="flex items-center gap-6  border-b pb-2  ">
                        <IconImage
                          src={myprofile}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href="#">
                          <span
                            className={`${font16} text-gray-700 hover:text-primary_color`}
                          >
                            My Profile
                          </span>
                        </Link>
                      </span>

                      <span className="flex items-center gap-6 border-b pb-2    ">
                        <IconImage
                          src={myorder}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href="#">
                          <span className={`${font16} text-gray-600  `}>
                            My Order
                          </span>
                        </Link>
                      </span>
                      <span className="flex items-center gap-6 border-b pb-2   ">
                        <IconImage
                          src={userdashboard}
                          size={27}
                          alt="notification icon"
                        />
                        {
                          <Link href="/admin_dashboard">
                            <span
                              className={`${font16} text-gray-700 hover:text-primary_color`}
                            >
                              Dashboard
                            </span>
                          </Link>
                        }
                      </span>
                      <div onClick={logout}>
                        <div className="flex items-center gap-6 cursor-pointer     ">
                          <IconImage
                            src={singoutIcon}
                            size={27}
                            alt="notification icon"
                          />
                          <span className={`${font16} text-gray-700`}>
                            Logout
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* {currentUser.role === "personal" && (
                    <div className="flex flex-col     space-y-3 p-4 ">
                      <span className="flex items-center gap-6  border-b pb-2  ">
                        <IconImage
                          src={myprofile}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href={`/personal_dashboard/personal_info`}>
                          <span
                            className={`${font16} text-gray-700 hover:text-primary_color`}
                          >
                            My Profile
                          </span>
                        </Link>
                      </span>

                      <span className="flex items-center gap-6 border-b pb-2    ">
                        <IconImage
                          src={myorder}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href="#">
                          <span className={`${font16} text-gray-600  `}>
                            My Order
                          </span>
                        </Link>
                      </span>
                      <span className="flex items-center gap-6 border-b pb-2   ">
                        <IconImage
                          src={userdashboard}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href="/personal_dashboard/personal_info">
                          <span
                            className={`${font16} text-gray-700 hover:text-primary_color`}
                          >
                            Dashboard
                          </span>
                        </Link>
                      </span>
                      <div onClick={logout}>
                        <div className="flex items-center gap-6 cursor-pointer     ">
                          <IconImage
                            src={singoutIcon}
                            size={27}
                            alt="notification icon"
                          />
                          <span className={`${font16} text-gray-700`}>
                            Logout
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                  {currentUser.role === "business" && (
                    <div className="flex flex-col     space-y-3 p-4 ">
                      <span className="flex items-center gap-6  border-b pb-2  ">
                        <IconImage
                          src={myprofile}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href={`/business/${currentUser.username}`}>
                          <span
                            className={`${font16} text-gray-700 hover:text-primary_color`}
                          >
                            My Profile
                          </span>
                        </Link>
                      </span>

                      <span className="flex items-center gap-6 border-b pb-2    ">
                        <IconImage
                          src={myorder}
                          size={27}
                          alt="notification icon"
                        />
                        <Link href="#">
                          <span className={`${font16} text-gray-600  `}>
                            My Order
                          </span>
                        </Link>
                      </span>
                      <span className="flex items-center gap-6 border-b pb-2   ">
                        <IconImage
                          src={userdashboard}
                          size={27}
                          alt="notification icon"
                        />
                        {
                          <Link href="/business_dashboard/business_info">
                            <span
                              className={`${font16} text-gray-700 hover:text-primary_color`}
                            >
                              Dashboard
                            </span>
                          </Link>
                        }
                      </span>
                      <div onClick={logout}>
                        <div className="flex items-center gap-6 cursor-pointer     ">
                          <IconImage
                            src={singoutIcon}
                            size={27}
                            alt="notification icon"
                          />
                          <span className={`${font16} text-gray-700`}>
                            Logout
                          </span>
                        </div>
                      </div>
                    </div>
                  )} */}
                </PopoverContent>
              </Popover>
           
        </div>
          }
      </div>
    </div>
  );
}
