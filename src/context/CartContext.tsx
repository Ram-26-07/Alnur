import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, shippingFor } from "../data/products";
import type { CartLine, Order } from "../types";

const CART_KEY = "alnur-cart";
const ORDER_KEY = "alnur-orders";

type CartContextValue = {
  lines: CartLine[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addLine: (productId: string, qty?: number, option?: string, openDrawer?: boolean) => void;
  setQty: (productId: string, option: string | undefined, qty: number) => void;
  removeLine: (productId: string, option?: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  saveOrder: (order: Order) => void;
  getOrder: (id: string) => Order | undefined;
};

const CartContext = createContext<CartContextValue | null>(null);

function sameLine(line: CartLine, productId: string, option?: string) {
  return line.productId === productId && (line.option ?? "") === (option ?? "");
}

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line) =>
        line &&
        typeof line.productId === "string" &&
        typeof line.qty === "number" &&
        getProduct(line.productId),
    );
  } catch {
    return [];
  }
}

function readOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setLines(readCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const addLine = (productId: string, qty = 1, option?: string, openDrawer = true) => {
    const product = getProduct(productId);
    if (!product) return;
    setLines((current) => {
      const existing = current.find((line) => sameLine(line, productId, option));
      const nextQty = Math.min(product.stock, (existing?.qty ?? 0) + qty);
      if (existing) {
        return current.map((line) =>
          sameLine(line, productId, option) ? { ...line, qty: nextQty } : line,
        );
      }
      return [...current, { productId, qty: Math.min(product.stock, qty), option }];
    });
    if (openDrawer) setDrawerOpen(true);
  };

  const setQty = (productId: string, option: string | undefined, qty: number) => {
    const product = getProduct(productId);
    if (!product) return;
    setLines((current) => {
      if (qty <= 0) return current.filter((line) => !sameLine(line, productId, option));
      return current.map((line) =>
        sameLine(line, productId, option)
          ? { ...line, qty: Math.min(product.stock, qty) }
          : line,
      );
    });
  };

  const removeLine = (productId: string, option?: string) => {
    setLines((current) => current.filter((line) => !sameLine(line, productId, option)));
  };

  const clear = () => setLines([]);

  const subtotal = lines.reduce((sum, line) => {
    const product = getProduct(line.productId);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const count = lines.reduce((sum, line) => sum + line.qty, 0);

  const saveOrder = (order: Order) => {
    const orders = readOrders();
    localStorage.setItem(ORDER_KEY, JSON.stringify([order, ...orders].slice(0, 20)));
    setLines([]);
    setDrawerOpen(false);
  };

  const getOrder = (id: string) => readOrders().find((order) => order.id === id);

  const value = useMemo(
    () => ({
      lines,
      drawerOpen,
      setDrawerOpen,
      addLine,
      setQty,
      removeLine,
      clear,
      count,
      subtotal,
      shipping,
      total,
      saveOrder,
      getOrder,
    }),
    [lines, drawerOpen, count, subtotal, shipping, total],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
