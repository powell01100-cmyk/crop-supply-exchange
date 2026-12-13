import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products, type Product } from "./data";

type Line = { id: string; qty: number };
type CartCtx = {
  lines: (Line & { product: Product })[];
  count: number;
  total: number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
};
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    try {
      const s = localStorage.getItem("cart");
      if (s) setLines(JSON.parse(s) as Line[]);
    } catch {}
  }, []);
  const save = (l: Line[]) => {
    setLines(l);
    localStorage.setItem("cart", JSON.stringify(l));
  };
  const full = lines.flatMap((l) => {
    const product = products.find((p) => p.id === l.id);
    return product ? [{ ...l, product }] : [];
  });
  const value: CartCtx = {
    lines: full,
    count: full.reduce((a, l) => a + l.qty, 0),
    total: full.reduce((a, l) => a + l.qty * l.product.price, 0),
    add: (id) => {
      const ex = lines.find((l) => l.id === id);
      save(ex ? lines.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { id, qty: 1 }]);
    },
    setQty: (id, qty) => save(qty <= 0 ? lines.filter((l) => l.id !== id) : lines.map((l) => (l.id === id ? { ...l, qty } : l))),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
