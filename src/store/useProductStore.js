import { create } from "zustand";
import {
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/api/productsApi";

export const useProductStore = create((set) => ({
  products: [],
  loading: false,
  actionLoading: false,
  error: null,

  //fetch
  fetchProducts: async () => {
    try {
      set({ loading: true, error: null });
      const data = await getProduct();
      set({ products: data });
    } catch (err) {
      set({ error: "Gagal Mengambil Data" });
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  //create
  addProduct: async (product) => {
    try {
      set({ actionLoading: true, error: null });
      const newProduct = await createProduct(product);
      set((state) => ({
        products: [...state.products, newProduct],
      }));
    } catch (err) {
      console.error(err);
    } finally {
      set({ actionLoading: false });
    }
  },

  //update
  editProduct: async (id, product) => {
    try {
      set({ actionLoading: true, error: null });
      const updated = await updateProduct(id, product);
      set((state) => ({
        products: state.products.map((item) =>
          item.id === id ? updated : item,
        ),
      }));
    } catch (err) {
      console.error(err);
    } finally {
      set({ actionLoading: false });
    }
  },

  //delete
  removeProduct: async (id) => {
    try {
      set({ actionLoading: true, error: null });
      await deleteProduct(id);
      set((state) => ({
        products: state.products.filter((item) => item.id !== id),
      }));
    } catch (err) {
      console.error(err);
    } finally {
      set({ actionLoading: false });
    }
  },
}));
