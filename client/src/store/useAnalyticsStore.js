import { create } from "zustand";
import { axiosInstance } from "@/lib/axios";

export const useAnalyticsStore = create((set) => ({
  summary: { totalUrls: 0, totalClicks: 0 },
  clicks: [],
  urlAnalytics: null,
  isLoadingClicks: false,
  isLoadingUrl: false,

  getSummary: async () => {
    try {
      const { data } = await axiosInstance.get("/analytics/summary");
      set({ summary: data.summary });
    } catch (error) { console.error("Analytics summary error:", error); }
  },

  getClicksByDate: async (days = 30) => {
    try {
      set({ isLoadingClicks: true });
      const { data } = await axiosInstance.get(`/analytics/clicks?days=${days}`);
      set({ clicks: data.clicks });
    } catch (error) { console.error("Click analytics error:", error); }
    finally { set({ isLoadingClicks: false }); }
  },

  fetchDashboardAnalytics: async () => {
    const state = useAnalyticsStore.getState();
    await Promise.all([state.getSummary(), state.getClicksByDate(30)]);
  },

  fetchUrlAnalytics: async (id) => {
    try {
      set({ isLoadingUrl: true, urlAnalytics: null });
      const { data } = await axiosInstance.get(`/analytics/url/${id}`);
      set({ urlAnalytics: data.analytics });
    } catch (error) { console.error("URL analytics error:", error); }
    finally { set({ isLoadingUrl: false }); }
  },
}));
