import { create } from "zustand";
import { persist } from "zustand/middleware";


//just storing id and title of item in cart
export interface CartItem {
  _id: string;
  title: string;
}

interface CartState {
  items: CartItem[];
  loading: boolean;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  // API actions
  handleAddToCart: (serviceId: string, title: string) => Promise<void>;
  handleDeleteFromCart: (serviceId: string) => Promise<void>;
  fetchCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [], // array of cart items
      loading: false,

      addToCart: (item) => {
        set((state) => {
          const exists = state.items.find((i) => i._id === item._id); // check if the is already in cart
          if (exists) return state; // if yes then return
          return { items: [...state.items, item] }; // else add to cart that item
        });
      },

      removeFromCart: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item._id !== id),
        }));
      },

      clearCart: () => {
        set({ items: [] }); //remove all items from array
      },

      isInCart: (id) => {
        return get().items.some((item) => item._id === id); //check if it is in cart
      },

      // Add to cart via API and update local state
      handleAddToCart: async (serviceId, title) => {
        set({ loading: true });
        try {
          const response = await fetch("/api/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ serviceId, title }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error);
          }

          // Update local state
          get().addToCart({ _id: serviceId, title });
        } catch (error) {
          console.error("Error adding to cart:", error);
          throw error;
        } finally {
          set({ loading: false });
        }
      },

      // Delete from cart via API and update local state
      handleDeleteFromCart: async (serviceId) => {
        set({ loading: true });
        try {
          const response = await fetch(`/api/cart/${serviceId}`, {
            method: "DELETE",
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error);
          }

          // Update local state
          get().removeFromCart(serviceId);
        } catch (error) {
          console.error("Error removing from cart:", error);
          throw error;
        } finally {
          set({ loading: false });
        }
      },

      // Fetch cart from API
      fetchCart: async () => {
        set({ loading: true });
        try {
          const response = await fetch("/api/cart");
          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error);
          }

          // Map API response to local state format
          const items = data.data.map((item: { serviceId: string; title: string }) => ({
            _id: item.serviceId,
            title: item.title,
          }));

          set({ items });
        } catch (error) {
          console.error("Error fetching cart:", error);
        } finally {
          set({ loading: false });
        }
      },

    }),
    {
      name: "cart-storage", // store it locally named as this
    }
  )
);
