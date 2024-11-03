import db from "@/config/model";
import sequelize from "@/config/sequalize";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { Op } from "sequelize";

// export async function POST(req) {
//   // Parse the request body
//   const body = await req.json();
//   const {
//     username,
//     email,
//     password,
//     role,
//     firstName,
//     lastName,

//     funds,
//     employees,
//     status,
//     description,

//     businessName,
//     businessType,
//     phoneNumber,
//     profileThumb,
//     city,
//     address,
//     country,
//     category,
//     verified,
//     subcategory,
//     gallery,
//   } = body;

//   console.log(businessName, username, email, address, country, city);

//   // Validate required fields
//   if (!username || !email || !password) {
//     return NextResponse.json({
//       status: 400,
//       message: "Username, email, and password are required.",
//     });
//   }

//   try {
//     // Hash the password
//     const hashPassword = await bcrypt.hash(password, 10);

//     // Check if the user already exists
//     const existingUser = await db.User.findOne({
//       where: {
//         [Op.or]: [{ email }, { username }],
//       },
//     });

//     if (existingUser) {
//       return NextResponse.json({
//         status: 400,
//         message: "User already exists.",
//       });
//     }

//     const lowercaseUsername = username.toLowerCase().replace(/[^a-z0-9@]/g, "");

//     // Create the new user
//     const newUser = await User.create({
//       username: lowercaseUsername,
//       email,
//       password: hashPassword,
//       role,
//     });

//     if (!newUser) {
//       return NextResponse.json({
//         status: 500,
//         message: "Failed to create user.",
//       });
//     }

//     if (role === "business") {
//       const business = await BusinessProfile.create({
//         username: lowercaseUsername,
//         businessName,
//         businessType,
//         phoneNumber,
//         profileThumb,

//         category,
//         verified,
//         subcategory,
//         gallery,
//         funds,
//         employees,
//         status,
//         description,
//       });

//       if (!business) {
//         return NextResponse.json({
//           status: 500,
//           message: "Failed to create business profile.",
//         });
//       }
//     }

//     const newaddress = await db.Address.create({
//       country,

//       city,
//       username: lowercaseUsername,
//     });
//     console.log(newaddress);
//     if (!newaddress) {
//       return NextResponse.json({
//         status: 500,
//         message: "Failed to create address.",
//       });
//     }

//     return NextResponse.json({
//       status: 201,
//       newUser,
//       message: "profile created successfully",
//     });
//   } catch (error) {
//     console.error("Error registering user:", error);
//     return NextResponse.json(
//       { status: 500, message: "Internal Server Error" },
//       { status: 500 }
//     );
//   }
// }

export async function POST(req) {
  // Parse the request body
  const body = await req.json();
  const {
    username,
    email,
    password,
    role,
    firstName,
    lastName,
    dob,
    funds,
    employees,
    status,
    description,
    gender,
    businessName,
    businessType,
    phoneNumber,
    profileThumb,
    city,
    address,
    country,
    category,
    verified,
    subcategory,
    gallery,
  } = body;

  // Validate required fields
  if (!username || !email || !password) {
    return NextResponse.json({
      status: 400,
      message: "Username, email, and password are required.",
    });
  }

  // Start a transaction
  const transaction = await sequelize.transaction();

  try {
    // Hash the password
    const hashPassword = await bcrypt.hash(password, 10);

    // Check if the user already exists
    const existingUser = await db.User.findOne({
      where: {
        [Op.or]: [{ email }, { username }],
      },
      transaction,
    });

    if (existingUser) {
      await transaction.rollback();
      return NextResponse.json({
        status: 400,
        message: "User already exists.",
      });
    }

    const lowercaseUsername = username.toLowerCase().replace(/[^a-z0-9@]/g, "");

    // Create the new user
    const user = await db.User.create(
      {
        username: lowercaseUsername,
        email,
        password: hashPassword,
        role,
      },
      { transaction }
    );

    // Handle role-based profile creation
    if (role === "business") {
      await db.BusinessProfile.create(
        {
          username: user.username,
          businessName,
          businessType,
          phoneNumber,
          category,
          profileThumb,
          funds,
          employees,
          description,
          subcategory,
          status,
          verified,
          gallery,
        },
        { transaction }
      );
    } else {
      await db.PersonalProfile.create(
        {
          username: user.username,
          firstName,
          lastName,
          dob,
          verified,
          profileThumb,
          gender,
        },
        { transaction }
      );
    }

    // Create the address
    await db.Address.create(
      {
        username: user.username,
        country,
        city,
        address,
      },
      { transaction }
    );

    // Commit the transaction
    await transaction.commit();

    // Send verification email

    return NextResponse.json({
      status: 201,
      user,
      message: " Business profile created successfully",
    });
  } catch (error) {
    // Rollback the transaction if any error occurs
    await transaction.rollback();
    console.error("Error registering user:", error);
    return NextResponse.json(
      { status: 500, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const businessName = searchParams.get("search");

  // Pagination parameters
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 10;
  const offset = (page - 1) * limit;

  const whereConditions = { status: "approved" };

  try {
    // Include business name in where clause only if it exists
    if (businessName) {
      whereConditions.businessName = { [Op.like]: `%${businessName}%` };
    }

    // Fetch profiles with pagination and associations
    const { rows: profiles, count: totalRecords } =
      await db.User.findAndCountAll({
        attributes: ["username", "email"],
        include: [
          {
            model: db.BusinessProfile,
            as: "businessProfile",
            where: whereConditions,
            attributes: [
              "businessName",
              "status",
              "verified",
              "category",
              "subcategory",
            ],
            required: false,
          },
          // {
          //   model: db.PersonalProfile,
          //   as: "personalProfile",
          //   attributes: ["firstName", "lastName", "status", "verified"],
          //   required: false,
          // },
          {
            model: db.Address,
            as: "addresses",
            required: false,
          },
        ],
        order: [["createdAt", "DESC"]],
        offset,
        limit,
      });

    // Return empty array if no profiles are found
    if (profiles.length === 0) {
      return NextResponse.json({
        profiles: [],
        totalRecords: 0,
        totalPages: 0,
        currentPage: page,
      });
    }

    // Format profiles to include business, personal, and address data
    const formattedProfiles = profiles.map((user) => ({
      email: user.email,
      username: user.username,
      businessProfile: user.businessProfile
        ? user.businessProfile.toJSON()
        : null,
      personalProfile: user.personalProfile
        ? user.personalProfile.toJSON()
        : null,
      addresses: user.addresses
        ? user.addresses.map((addr) => addr.toJSON())
        : [],
    }));

    // Calculate total pages
    const totalPages = Math.ceil(totalRecords / limit);

    // Return response with profiles and pagination info
    return NextResponse.json({
      profiles: formattedProfiles,
      totalRecords,
      totalPages,
      currentPage: page,
    });
  } catch (error) {
    console.error("Error fetching profiles:", error);
    return NextResponse.json(
      { message: "Error fetching profiles" },
      { status: 500 }
    );
  }
}
