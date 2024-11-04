import PaginationComponent from "@/components/Pagination/PaginationComponent";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axiosInstance from "@/lib/axios";

export default async function RequestReview() {
  try {
    const response = await axiosInstance.get("/api/request-review");

    const data = response?.data?.data || [];
    const { totalRecords, totalPages, currentPage, limit } =
      response?.data?.pagination || {};

    if (data.length === 0) {
      return <p>No request review found</p>;
    }

    return (
      <div>
        <div className="w-full lg:w-[750px] overflow-hidden overflow-x-auto space-y-6 rounded-md px-2">
          <h1 className="text-primary_color text-lg text-center">
            Request reviews
          </h1>
          <Table className="px-8 border">
            <TableHeader className="w-fit h-14">
              <TableRow>
                <TableHead className="text-lg text-gray-700 font-medium">
                  Business Name
                </TableHead>
                <TableHead className="text-lg text-gray-700 font-medium">
                  Address
                </TableHead>
                <TableHead className="text-lg text-gray-700 font-medium">
                  Website
                </TableHead>
                <TableHead className="text-lg text-gray-700 font-medium">
                  Description
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>{review.businessName?.slice(0, 15)}</TableCell>
                  <TableCell>{review.address?.slice(0, 15)}</TableCell>
                  <TableCell>{review.website?.slice(0, 15)}</TableCell>
                  <TableCell>{review.message?.slice(0, 15)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {limit < totalRecords && (
            <PaginationComponent
              currentPage={currentPage}
              totalPages={totalPages}
              totalRecords={totalRecords}
              baseUrl="/admin_dashboard/request-review?"
            />
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error("Failed to fetch data:", error);
    return <p>Failed to load request reviews</p>;
  }
}
