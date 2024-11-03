import Layout from "@/components/Layout/Layout";
import SideBarLinks from "@/components/SidebarLinks/SidebarLinks";
import { adminDashboardSidebarLinks } from "@/constant";

export default function BusinessDashboardLayout({ children }) {
  return (
    <Layout>
      <div className="max-w-[1380px] mx-auto">
        <div className="  md:grid px-6   md:grid-cols-3  w-full relative space-y-10 gap-8  ">
          <SideBarLinks options={adminDashboardSidebarLinks} />

          <main className="col-span-2   ">{children}</main>
        </div>
      </div>
    </Layout>
  );
}
