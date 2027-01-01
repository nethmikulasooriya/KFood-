import mongoose from "mongoose";
import validator from "validator";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, //name is required
      trim: true,
      minLength: 2, //String should be greater than 2 characters
      maxLength: 100,
    },

    brand: {
      type: String,
      trim: true,
      maxLength: 50,
    },
    category: {
      type: String,
      required: true,
      enum: ["ramen", "snack", "drink"], //categories we got
      lowercase: true, //converting string to the lowercase
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 1, //price should be greater than 1
    },
    description: {
      type: String,
      trim: true,
      maxLength: 1000,
    },
    flavour: {
      type: String,
      trim: true,
      maxLength: 100,
    },
    images: {
      type: [
        {
          type: String,
          trim: true,
          required: true,
        },
      ],
      required: true,
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "At least one image is required",
      },
    },

    ingredients: {
      type: [String],
      default: [],
    },

    cookingTimeSeconds: {
      type: Number,
      min: 1,
    },

    waterAmountMl: {
      type: Number,
      min: 1,
    },

    cookingInstructions: [
      {
        type: String,
        trim: true,
      },
    ],

    isAvailable: {
      type: Boolean,
      default: true, //product is available by default
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },

  {
    timestamps: true,
  },
);

const Product = mongoose.model("Product", ProductSchema);

export default Product;
