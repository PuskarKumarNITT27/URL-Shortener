import { create } from "zustand";
import { axiosInstance } from "@/lib/axios";
import { toast } from "sonner";

const initialPagination = {
  page: 1,
  limit: 10,
  totalUrls: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPrevPage: false,
};

export const useUrlStore = create((set, get) => ({
  urls: [],

  pagination: initialPagination,

  search: "",

  isLoading: false,
  isDeleting: false,
  isUpdating: false,
  isCreating: false,

  error: null,

  setSearch: (search) => set({ search }),

  resetUrls: () =>
    set({
      urls: [],
      search: "",
      pagination: initialPagination,
      error: null,
    }),

  fetchUrls: async (page = 1) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const { search, pagination } = get();

      const response = await axiosInstance.get("/urls", {
        params: {
          page,
          limit: pagination.limit,
          search,
        },
      });

      set({
        urls: response.data.urls,
        pagination: response.data.pagination,
      });
    } catch (error) {
      console.error("FETCH URLS ERROR:", error);

      const message =
        error.response?.data?.message ||
        "Failed to load URLs";

      set({
        error: message,
      });
    } finally {
      set({
        isLoading: false,
      });
    }
  },

  createUrl: async (originalUrl) => {
    try {
      set({
        isCreating: true,
      });

      await axiosInstance.post("/urls", {
        originalUrl,
      });

      toast.success("Short URL created successfully");

      set({
        search: "",
      });

      await get().fetchUrls(1);

      return true;
    } catch (error) {
      console.error("CREATE URL ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to create short URL"
      );

      return false;
    } finally {
      set({
        isCreating: false,
      });
    }
  },

  updateUrl: async (id, data) => {
    try {
      set({
        isUpdating: true,
      });

      const response = await axiosInstance.patch(
        `/urls/${id}`,
        data
      );

      toast.success("URL updated successfully");

      const updatedUrl = response.data.url;

      set((state) => ({
        urls: state.urls.map((url) =>
          url._id === id ? updatedUrl : url
        ),
      }));

      return true;
    } catch (error) {
      console.error("UPDATE URL ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to update URL"
      );

      return false;
    } finally {
      set({
        isUpdating: false,
      });
    }
  },

  deleteUrl: async (id) => {
    try {
      set({
        isDeleting: true,
      });

      await axiosInstance.delete(`/urls/${id}`);

      toast.success("URL deleted successfully");

      const { pagination, urls } = get();

      const targetPage =
        urls.length === 1 && pagination.page > 1
          ? pagination.page - 1
          : pagination.page;

      await get().fetchUrls(targetPage);

      return true;
    } catch (error) {
      console.error("DELETE URL ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to delete URL"
      );

      return false;
    } finally {
      set({
        isDeleting: false,
      });
    }
  },
}));