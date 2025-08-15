import { httpGet } from "./http";
import type { Products } from "../interfaces/product.interface";

export async function getProducts() {
  return httpGet<Products[]>("stripe/dbProducts");
}
