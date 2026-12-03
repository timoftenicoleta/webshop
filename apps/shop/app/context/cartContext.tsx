import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface CartItemData {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

export type CartProduct = Pick<
  CartItemData,
  "productId" | "title" | "price" | "thumbnail"
>;

type CartContextValue = {
  items: CartItemData[];
  addItem: (product: CartProduct) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  totalItems: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "webshop-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemData[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load the cart from localStorage when the app mounts.
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        setItems(JSON.parse(savedCart) as CartItemData[]);
      }
    } catch {
      // Ignore invalid or unavailable saved cart data.
      setItems([]);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Persist cart changes after the initial load.
  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isInitialized]);

  function addItem(product: CartProduct) {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.productId === product.productId,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.productId === product.productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  }

  function removeItem(productId: number) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.productId !== productId),
    );
  }

  function updateQuantity(productId: number, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  }

  // Derive the total instead of maintaining separate count state.
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const value: CartContextValue = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    totalItems,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}