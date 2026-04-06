import AsyncStorage from "@react-native-async-storage/async-storage";
import { CartItem } from "../types";

const CART_KEY = "CART_DATA";

export const saveCart = async (cart: CartItem[]) => {
  try {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.log("Error saving cart", error);
  }
};

export const loadCart = async (): Promise<CartItem[]> => {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    const cart: CartItem[] = data ? JSON.parse(data) : [];
    // Ensure each item has quantity
    return cart.map(item => ({ ...item, quantity: item.quantity || 1 }));
  } catch (error) {
    console.log("Error loading cart", error);
    return [];
  }
};