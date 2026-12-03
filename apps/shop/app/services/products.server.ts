
export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
}

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
export async function getProducts(
  limit = 4,
  skip = 0,
): Promise<ProductsResponse> {
  const response = await fetch(
    `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
  );

  if (!response.ok) {
    throw new Response("Failed to fetch products", {
      status: response.status,
    });
  }

  return (await response.json()) as ProductsResponse;
}
