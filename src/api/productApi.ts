import axios from "axios";
import { Product } from "../types";

const BASE_URL = "https://fakestoreapi.com";

export const fetchProductsApi = async (): Promise<Product[]> => {
  try {
    const response = await axios.get<Product[]>(`${BASE_URL}/products`);
    return response.data;
  } catch (error) {
    console.log("API Error:", error);
    throw error;
  }
};

export const fetchProductByIdApi = async (id: number): Promise<Product> => {
  try {
    const response = await axios.get<Product>(`${BASE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.log("API Error:", error);
    throw error;
  }
};