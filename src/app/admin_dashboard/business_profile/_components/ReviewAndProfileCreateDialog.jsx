"use client";
import MultiFileUpload from "@/components/MultiFileUpload";
import PasswordInput from "@/components/PasswordInput";
import Rating from "@/components/Rating/Rating";
import SelectComponent from "@/components/SelectInput";
import SingleFileUpload from "@/components/SingleFileUpload";
import Spinner from "@/components/Spinner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { countries } from "@/constant";
import axiosInstance from "@/lib/axios";
import { generateEmail, generateUsername } from "@/utils/generateusername";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LuUser2 } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";

export default function ReviewAndProfileCreateDialog({ profile }) {
  const router = useRouter();

  // State Management
  const [uploadUrls, setUploadUrls] = useState([]);
  const [uploadUrl, setUploadUrl] = useState();
  const [rating, setRating] = useState(0);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const username = generateUsername();
  const email = generateEmail(username);

  // Initialize form state for user and review
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    username: username,
    email: email,
    password: username,
    role: "personal",
    status: "approved",
    verified: false,
    country: profile?.addresses?.country || "",
    city: profile?.addresses?.city || "",
    address: profile?.addresses?.address || "",
  });

  const [reviewData, setReviewData] = useState({
    title: "",
    comment: "",
    verified: false,
    profileId: profile?.username,
    username: username,
  });

  useEffect(() => {
    if (profile) {
      setUserData((prevData) => ({
        ...prevData,
        country: profile?.addresses?.country || "",
        city: profile?.addresses?.city || "",
        address: profile?.addresses?.address || "",
      }));

      setReviewData((prevData) => ({
        ...prevData,
        profileId: profile?.username || "",
      }));
    }
  }, [profile]);

  // Reset form fields
  const resetForm = () => {
    setUserData({
      firstName: "",
      lastName: "",
      username: generateUsername(),
      email: generateEmail(username),
      password: username,
      role: "personal",
      verified: false,
      country: profile?.addresses?.country || "",
      address: profile?.addresses?.address || "",
      city: profile?.addresses?.city || "",
      uploadUrl: "",
    });

    setReviewData({
      title: "",
      comment: "",
      rating: 0,
      verified: false,
      profileId: profile?.username,
      uploadUrls: [],
    });

    // Reset image upload states
    setUploadUrls([]); // Reset multi-file uploads
    setUploadUrl(""); // Reset single file upload
    setRating(0);
  };

  // Handle form submission
  // Handle form submission
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      // Submit user data first
      const userResponse = await axiosInstance.post("/api/user", {
        ...userData,
        profileThumb: uploadUrl,
      });
      console.log(userResponse);
      // Check if the user creation was successful
      if (userResponse?.data?.status === 201) {
        const createdUser = userResponse.data.user; // Assuming the user data is returned

        // Submit review data only after user creation
        const reviewResponse = await axiosInstance.post("/api/review", {
          ...reviewData,
          rating,
          status: "approved",
          username: createdUser.username, // Use the username of the created user
          images: uploadUrls,
          profileId: profile?.username,
        });

        // Check if the review creation was successful
        if (reviewResponse?.data?.status === 201) {
          setSuccess("Review submitted successfully!");
          resetForm(); // Reset form fields, including image uploads
          router.refresh();
        } else {
          throw new Error(
            reviewResponse.data.error || "Failed to submit review"
          );
        }
      } else {
        setError(userResponse.data.message || "Failed to create user");
      }
    } catch (error) {
      setError(
        error.response?.data?.error ||
          error.message ||
          "An error occurred while submitting. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form fields

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReviewData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle checkbox change
  const handleCheckboxChange = (checked) => {
    setReviewData((prev) => ({
      ...prev,
      verified: checked,
    }));
  };

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <DialogContent className="h-screen overflow-hidden overflow-y-auto">
      <DialogTitle>Create Review and Profile</DialogTitle>
      <form className="rounded-lg py-10 space-y-6" onSubmit={handleSubmit}>
        {/* Review Data */}
        <div className="w-full border rounded-md space-y-8 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4">
            <div>
              <h1 className="text-xl">Rating</h1>
              <div className="flex gap-2 ">
                <Rating
                  value={rating}
                  isEditable
                  size={18}
                  rating={rating}
                  setRating={setRating}
                />
              </div>
            </div>
          </div>

          <div className="col-span-2 space-y-4">
            <Input
              placeholder="Title"
              className="h-10"
              name="title"
              value={reviewData.title}
              onChange={handleInputChange}
            />
            <Textarea
              placeholder="Write your review"
              className="min-h-28"
              name="comment"
              value={reviewData.comment}
              onChange={handleInputChange}
            />
          </div>

          <MultiFileUpload
            uploadUrls={uploadUrls}
            setUploadUrls={setUploadUrls}
          />

          <div className="flex gap-4 items-center">
            <Checkbox
              checked={reviewData.verified}
              onCheckedChange={handleCheckboxChange}
            />
            <Label className="text-sm">Verified</Label>
          </div>
        </div>

        {/* User Profile */}
        <div className="space-y-4">
          <h1 className="text-center text-lg font-semibold my-6">
            Profile Page
          </h1>

          <div className="flex gap-4 items-center border-b-2 pb-4">
            <SingleFileUpload
              uploadUrl={userData.profileThumb || uploadUrl}
              setUploadUrl={setUploadUrl}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={userData.firstName}
              onChange={handleUserChange}
              required
            />
            <Input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={userData.lastName}
              onChange={handleUserChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center border gap-2 rounded-sm overflow-hidden">
              <LuUser2 className="text-2xl bg-gray-100 h-10 p-2" />
              <Input
                type="text"
                name="username"
                placeholder="Username"
                value={userData.username}
                onChange={handleUserChange}
                required
              />
            </div>
            <Input
              type="email"
              name="email"
              placeholder="Email"
              value={userData.email}
              onChange={handleUserChange}
              required
              icon={MdOutlineMail}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PasswordInput
              placeholder="Create Password"
              name="password"
              value={userData.password}
              onChange={handleUserChange}
              required
            />
            <SelectComponent
              options={countries}
              value={userData.country}
              onChange={(value) => setUserData({ ...userData, country: value })}
              placeholder="Select your country"
              required
            />
          </div>

          <Input
            type="text"
            name="city"
            placeholder="city"
            value={userData.city}
            onChange={handleUserChange}
          />
          <div className="flex gap-4 items-center">
            <Checkbox
              checked={userData.verified}
              onCheckedChange={(checked) =>
                setUserData({ ...userData, verified: checked })
              }
            />
            <Label className="text-sm">Verified</Label>
          </div>
        </div>

        {error && <h1 className="p-2 text-red-300">{error}</h1>}
        {success && <div className="text-green-300">{success}</div>}

        <Button
          variant="fillButton"
          type="submit"
          className="h-10 text-xs md:text-sm"
        >
          {isLoading ? <Spinner /> : "Submit Review and Create Profile"}
        </Button>
      </form>
    </DialogContent>
  );
}
