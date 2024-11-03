"use client";

import { Combobox } from "@/components/Combobox";
import { Input } from "@/components/ui/input";
import { countries } from "@/constant";
import { useRouter } from "next/navigation"; // For Next.js 13+ with app directory
import { useEffect, useState } from "react";

export default function SearchBar({
  baseUrl = "/",
  searchQuery,
  categoryFilter,
  countryFilter,
  categories,
}) {
  const router = useRouter();

  // State to hold search parameters
  const [search, setSearch] = useState(searchQuery || "");
  const [selectedCountry, setSelectedCountry] = useState(countryFilter || null);

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFilter || null
  );

  // Update the URL whenever a change occurs
  useEffect(() => {
    const query = new URLSearchParams();

    if (search) query.set("search", search);
    if (selectedCategory) query.set("category", selectedCategory.name);
    if (selectedCountry) query.set("country", selectedCountry?.name);

    // Update the URL with query parameters without a full page reload
    router.push(`${baseUrl}?${query.toString()}`);
  }, [search, selectedCategory, selectedCountry, router]);

  return (
    <div className="w-full">
      <div className="border flex flex-col md:flex-row overflow-hidden h-auto gap-4 py-4  rounded-md w-full space-x-4  px-2 items-center">
        <Input
          type="text"
          name="search"
          placeholder="Search your business"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 focus:outline-none px-4 w-full"
        />
        <Combobox
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          options={categories}
          placeholder="Category"
        />
        {/* <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 px-2   focus:rounded-md"
        >
          <option value="">All Categories</option>
          {categories?.length > 0 &&
            categories?.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
        </select> */}

        <Combobox
          selectedCategory={selectedCountry}
          setSelectedCategory={setSelectedCountry}
          options={countries}
          placeholder="Country"
        />
        {/* <select
          name="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="h-10 px-2"
        >
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option value={country.name} key={country.code}>
              {country.name}
            </option>
          ))}
        </select> */}
      </div>
    </div>
  );
}
