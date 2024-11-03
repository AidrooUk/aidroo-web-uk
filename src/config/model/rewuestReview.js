import { DataTypes } from "sequelize";
import sequelize from "../sequalize";

 
const RequestReview = sequelize.define(
  "RequestReview",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    businessName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    
    message: {
      type: DataTypes.TEXT,
      allowNull: true,  
    },
    
  },
  {
    timestamps: true, 
  }
);

export default RequestReview;
