import { Product } from "./index";

export type RootStackParamList = {
  Products: undefined;
  ProductDetail: { product: Product };
  Cart: undefined;
};