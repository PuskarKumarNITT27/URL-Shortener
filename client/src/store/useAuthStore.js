import { create } from "zustand";
import { axiosInstance } from "@/lib/axios.js";

export const useAuthStore = create((set) => ({
    user: null,
    isRegistering: false,
    isLoggingIn: false,
    isCheckingAuth:false,

    register: async(data) => {
        try{
            set({isRegistering:true})

            const response = await axiosInstance.post("/auth/register",data);
            set({user:response?.data?.user})

            return response?.data

        }catch(err){
            console.error(`Error: ${err.response?.data?.message}`)
            throw err
        }finally{
            set({isRegistering:false});
        }
    },

    login: async(data) => {
        try{
            set({isLoggingIn:true})

            const response = await axiosInstance.post("/auth/login",data);
            set({user: response?.data?.user})

            return response?.data
        }catch(err){
            console.error(`Error: ${err.response?.data?.message}`)
            throw err;
        }finally{
            set({isLoggingIn: false})
        }
    },

    checkAuth:async() =>{
        try{
            set({isCheckingAuth:true})
            const response = await axiosInstance.get("/auth/me");
            set({user: response?.data?.user})
        }catch {
            set({user: null})
        }finally{
            set({isCheckingAuth:false})
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");

            set({
            user: null,
            });

            return true;

        } catch (error) {
            console.error("LOGOUT ERROR:", error);

            return false;
        }
    },
}))
