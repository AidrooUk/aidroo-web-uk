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
  const response = await axiosInstance.get("/api/request-review");

  if (response.data.status !== 200) {
    return <p> no request review found</p>;
  }

  const { totalRecords, totalPages, currentPage, limit } =
    response.data.pagination;

  return (
    <div>
      <div className=" w-full lg:w-[750px] overflow-hidden overflow-x-auto space-y-6  rounded-md px-2">
        <h1 className="text-primary_color text-lg text-center">
          Request reviews
        </h1>
        <Table className="px-8 border">
          <TableHeader className="w-fit h-14   ">
            <TableRow>
              <TableHead className="text-lg text-gray-700 font-medium  ">
                Business Name
              </TableHead>
              <TableHead className="text-lg text-gray-700 font-medium  ">
                address
              </TableHead>
              <TableHead className="text-lg text-gray-700 font-medium  ">
                website
              </TableHead>

              <TableHead className="text-lg text-gray-700 font-medium  ">
                Description
              </TableHead>
              {/* <TableHead className="text-lg text-gray-700 font-medium  ">
              Verified
            </TableHead> */}
            </TableRow>
          </TableHeader>
          {response?.data?.data?.length > 0 && (
            <TableBody>
              {response?.data?.data?.map((review) => {
                return (
                  <TableRow key={review.id}>
                    <TableCell className=" ">
                      {review?.businessName.slice(0, 15)}
                    </TableCell>
                    <TableCell className=" ">
                      {review?.address.slice(0, 15)}
                    </TableCell>
                    <TableCell className=" ">
                      {review?.website.slice(0, 15)}
                    </TableCell>
                    <TableCell className=" ">
                      {review?.message.slice(0, 15)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          )}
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
}
