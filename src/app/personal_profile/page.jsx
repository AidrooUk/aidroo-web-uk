import { fetchSinglePersonalProfile } from "@/queries/admin-dashboard-getProfiles";
import PersonalProfileEditForm from "./_components/PersonalProfileEditForm";
import Layout from "@/components/Layout/Layout";

export default async function Personal_info({ searchParams }) {
  const username = searchParams.username;
  const { profiles } = fetchSinglePersonalProfile({ username });

  console.log(profiles);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center">
          <h1 className="py-4 text-center px-4 rounded-md bg-stone-100  border my-8 w-fit">
            Personal Profile details
          </h1>
        </div>

        <PersonalProfileEditForm />
      </div>
    </Layout>
  );
}
