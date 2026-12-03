import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  layout("./layout/storefront-layout.tsx", [
    index("routes/home.tsx"),
    route("cart", "routes/cart.tsx"),
    route("products/:productId", "routes/product.tsx"),
  ]),
  route("login", "routes/login.tsx"),
] satisfies RouteConfig;