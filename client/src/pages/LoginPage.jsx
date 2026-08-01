import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Lock, Mail } from "lucide-react";

import { useAuthStore } from "@/store/useAuthStore";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/layout/AuthLayout";

const LoginPage = () => {
    const navigate = useNavigate();

    const { login, isLoggingIn } = useAuthStore();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            toast.error("Enter your email and password");
            return;
        }

        try {
            await login(formData);

            toast.success("Logged in successfully");

            navigate("/dashboard");

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to manage and track your short links."
        >
            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Email */}
                <div className="space-y-2">
                    <Label htmlFor="email">
                        Email
                    </Label>

                    <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="h-11 pl-9"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                    <Label htmlFor="password">
                        Password
                    </Label>

                    <div className="relative">
                        <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                        <Input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            className="h-11 pl-9"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    className="mt-2 h-11 w-full text-sm"
                    disabled={isLoggingIn}
                >
                    {isLoggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isLoggingIn ? "Signing in..." : "Sign in"}
                </Button>

                <p className="text-center text-sm text-slate-500">
                    New to Shortify?{" "}

                    <Link
                        to="/register"
                        className="font-semibold text-blue-600 hover:underline"
                    >
                        Create an account
                    </Link>
                </p>

            </form>
        </AuthLayout>
    );
};

export default LoginPage;
