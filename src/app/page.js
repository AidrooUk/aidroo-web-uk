import LoginForm from "@/components/login/LoginForm";
import Link from "next/link";

export default function Home() {
  return (
    <div className=" border shadow dark:bg-dark p-8   space-y-4 max-w-[450px] mx-auto  my-10 rounded-lg">
 
      <LoginForm />
      <div className=" w-full flex flex-col items-center justify-center ">
        <Link href="/" className="  text-primary_color">
          Forgot Password?
        </Link>
      </div>
   
    </div>
  );
}
// import { getAllBusinessProfile } from "../queries/admin-dashboard-getProfiles";

// export default async function sitemap() {
//   try {
//     // Fetch all business profiles
//     const { businessProfiles } = await getAllBusinessProfile();

//     // Create an array of dynamic business URLs for the sitemap
//     const business = businessProfiles.map((profile) => ({
//       url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/business/${profile.username}`,
//     }));

//     // Return the array of URLs, including static ones
//     return [
//       {
//         url: `${process.env.NEXT_PUBLIC_API_BASE_URL}`,
//         lastModified: new Date().toISOString(),
//       },
//       ...business,
//     ];
//   } catch (error) {
//     console.error("Error generating sitemap:", error);
//     return [];
//   }
// }
// export default function robots() {
//   return {
//     rules: {
//       userAgent: "*",
//       allow: "/",
//       disallow: "/admin*",
//     },
//     sitemap: `${process.env.NEXT_PUBLIC_API_BASE_URL}/sitemap.xml`,
//   };
// }
