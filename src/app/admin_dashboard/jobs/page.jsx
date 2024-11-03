import Notfound from "@/components/Notfound";
import PaginationComponent from "@/components/Pagination/PaginationComponent";
import axiosInstance from "@/lib/axios";
import {
  fetchCategoriesWithOutLimit,
  fetchSubcategories,
} from "@/queries/category-and-subcategory";
import JobsAndProfileCreatedForm from "./_components/JobAndProfileCreatedForm";
import JobsFilterForm from "./_components/JobsFilterForm";
import JobsTable from "./_components/JobsTable";

export default async function Jobs({ searchParams }) {
  const category = searchParams.category_id;
  const searchTerm = searchParams.search || "";
  const subcategory = searchParams.subcategory_id;
  const country = searchParams.country;
  const page = searchParams.page || 1;
  const limit = searchParams.limit || 10;

  // Fetch data from the server-side function

  const jobs = await axiosInstance.get("/api/jobs", {
    params: {
      searchTerm,
      category,
      subcategory,
      country,
      page,
      limit,
    },
  });

  if (jobs.data.length === 0) {
    return <Notfound />;
  }
  const [categoriesData, subcategoriesData] = await Promise.all([
    fetchCategoriesWithOutLimit(),
    fetchSubcategories(category || 1),
  ]);

  const categories = categoriesData.categories;
  const subcategories = subcategoriesData.subcategories;
  // const baseUrl = `/business/${id}/reviews`;

  return (
    <div className="rounded-lg space-y-6 border p-2">
      {
        <JobsAndProfileCreatedForm
          categories={categories}
          subcategories={subcategories}
        />
      }

      <div className="flex flex-col justify-center items-center space-y-8 p-2">
        <JobsFilterForm categories={categories} subcategories={subcategories} />

        <JobsTable jobs={jobs.data.jobs} />
      </div>
      {limit < jobs.data.totalRecords && (
        <PaginationComponent
          currentPage={jobs.data.currentPage}
          totalPages={jobs.data.totalPages}
          totalRecords={jobs.data.totalRecords}
          baseUrl="/admin_dashboard/jobs?"
        />
      )}
    </div>
  );
}
