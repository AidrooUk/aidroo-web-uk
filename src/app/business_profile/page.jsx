import {
  fetchCategoriesWithOutLimit,
  fetchSubcategories,
} from "@/queries/category-and-subcategory";
import BusinessProfileUpdatedForm from "./_components/BusinessProfileUpdatedForm";
import { fetchSingleProfile } from "@/queries/admin-dashboard-getProfiles";
import Layout from "@/components/Layout/Layout";

export default async function BusinessProfile({ searchParams }) {
  const selectedCategoryId = searchParams.category_id;
  const username = searchParams.username;

  const [categoriesData, subcategoriesData, profile] = await Promise.all([
    fetchCategoriesWithOutLimit(),
    fetchSubcategories(selectedCategoryId || {}),

    fetchSingleProfile({ username }),
  ]);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center">
          <h1 className="py-4 text-center px-4 rounded-md bg-stone-100  border my-8 w-fit">
            Business Profile details
          </h1>
        </div>

        <BusinessProfileUpdatedForm
          categories={categoriesData.categories}
          subcategories={subcategoriesData.subcategories}
          profile={profile.profile}
          username={username}
        />
      </div>
    </Layout>
  );
}
