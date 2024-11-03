"use client";
import PasswordInput from "@/components/PasswordInput";
import SelectComponent from "@/components/SelectInput";
import SingleFileUpload from "@/components/SingleFileUpload";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { countries } from "@/constant";
import { LuUser2 } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";

export default function ProfilePage({ userData, setUserData, country }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (checked) => {
    setUserData((prevData) => ({
      ...prevData,
      userVerified: checked,
    }));
  };

  const handleCountryChange = (selectedCountry) => {
    setUserData((prevData) => ({
      ...prevData,
      country: selectedCountry.name,
    }));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-center text-lg font-semibold my-6">Profile Page</h1>

      <div className="flex gap-4 items-center border-b-2 pb-4">
        <SingleFileUpload
          uploadUrl={userData.profileThumb}
          setUploadUrl={(url) =>
            setUserData((prevData) => ({ ...prevData, profileThumb: url }))
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={userData.firstName}
          onChange={handleChange}
          required
        />
        <Input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={userData.lastName}
          onChange={handleChange}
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
            onChange={handleChange}
            required
          />
        </div>
        <Input
          type="email"
          name="email"
          placeholder="Email"
          value={userData.email}
          onChange={handleChange}
          required
          icon={MdOutlineMail}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PasswordInput
          placeholder="Create Password"
          name="password"
          value={userData.password}
          onChange={handleChange}
          required
        />
        <SelectComponent
          options={countries}
          value={userData.country || country}
          onChange={handleCountryChange}
          placeholder="Select your country"
        />
      </div>

      <div className="flex gap-4 items-center">
        <Checkbox
          checked={userData.userVerified}
          onCheckedChange={handleCheckboxChange}
        />
        <Label className="text-sm">Verified</Label>
      </div>
    </div>
  );
}
