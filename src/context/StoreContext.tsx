"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_KITCHEN_SETTINGS,
  DEFAULT_WEEKLY_MENU,
  KitchenSettings,
  WeeklyDayMenu,
} from "@/data/menuData";
import {
  BookedDateEntry,
  loadBookedDates,
  loadKitchenSettings,
  loadWeeklyMenu,
  saveBookedDates,
  saveKitchenSettings,
  saveWeeklyMenu,
} from "@/lib/supabase";

export interface CartItem {
  key: string; // unique id + variant + custom note
  id: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  category: string;
  notes?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  selectedZone: string;
  setSelectedZone: (zone: string) => void;
  kitchenSettings: KitchenSettings;
  updateKitchenSettings: (next: KitchenSettings) => Promise<void>;
  weeklyMenu: WeeklyDayMenu[];
  updateWeeklyMenu: (next: WeeklyDayMenu[]) => Promise<void>;
  bookedDates: BookedDateEntry[];
  updateBookedDates: (next: BookedDateEntry[]) => Promise<void>;
  waiterBotOpen: boolean;
  setWaiterBotOpen: (open: boolean) => void;
  pauseModalOpen: boolean;
  setPauseModalOpen: (open: boolean) => void;
  mobileCartOpen: boolean;
  setMobileCartOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "hari_cart_bag_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedZone, setSelectedZone] = useState<string>("Sarvashree Nagar");
  const [kitchenSettings, setKitchenSettings] = useState<KitchenSettings>(
    DEFAULT_KITCHEN_SETTINGS
  );
  const [weeklyMenu, setWeeklyMenu] =
    useState<WeeklyDayMenu[]>(DEFAULT_WEEKLY_MENU);
  const [bookedDates, setBookedDates] = useState<BookedDateEntry[]>([]);
  const [waiterBotOpen, setWaiterBotOpen] = useState(false);
  const [pauseModalOpen, setPauseModalOpen] = useState(false);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) setCart(JSON.parse(saved) as CartItem[]);
    } catch {
      // Ignore
    }
    void loadKitchenSettings().then(setKitchenSettings);
    void loadWeeklyMenu().then(setWeeklyMenu);
    void loadBookedDates().then(setBookedDates);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === item.key);
        if (existingIndex >= 0) {
          const copy = [...prev];
          copy[existingIndex] = {
            ...copy[existingIndex],
            quantity: copy[existingIndex].quantity + quantity,
          };
          return copy;
        }
        return [...prev, { ...item, quantity }];
      });
      showToast(`Added ${item.name} (${item.variantLabel}) to Order Bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const updateKitchenSettings = useCallback(
    async (next: KitchenSettings) => {
      setKitchenSettings(next);
      await saveKitchenSettings(next);
      showToast("Kitchen menu & rates updated live");
    },
    [showToast]
  );

  const updateWeeklyMenu = useCallback(
    async (next: WeeklyDayMenu[]) => {
      setWeeklyMenu(next);
      await saveWeeklyMenu(next);
      showToast("Weekly Mon–Sun planner saved");
    },
    [showToast]
  );

  const updateBookedDates = useCallback(
    async (next: BookedDateEntry[]) => {
      setBookedDates(next);
      await saveBookedDates(next);
      showToast("Event date availability updated live");
    },
    [showToast]
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      totalItems,
      totalAmount,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      selectedZone,
      setSelectedZone,
      kitchenSettings,
      updateKitchenSettings,
      weeklyMenu,
      updateWeeklyMenu,
      bookedDates,
      updateBookedDates,
      waiterBotOpen,
      setWaiterBotOpen,
      pauseModalOpen,
      setPauseModalOpen,
      mobileCartOpen,
      setMobileCartOpen,
      toastMessage,
      showToast,
    }),
    [
      cart,
      totalItems,
      totalAmount,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      selectedZone,
      kitchenSettings,
      updateKitchenSettings,
      weeklyMenu,
      updateWeeklyMenu,
      bookedDates,
      updateBookedDates,
      waiterBotOpen,
      pauseModalOpen,
      mobileCartOpen,
      toastMessage,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
