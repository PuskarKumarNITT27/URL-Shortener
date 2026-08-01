import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Lock, Mail, User } from "lucide-react";

import { useAuthStore } from "@/store/useAuthStore";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/layout/AuthLayout";

const RegisterPage = () => {

    const navigate = useNavigate();
    const { register, isRegistering } = useAuthStore();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name?.trim() || !formData.email?.trim() || !formData.password) {
            toast.error("Fill in every field to continue");
            return;
        }

        if (formData.password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        try {
            await register(formData);

            toast.success("Account created successfully");
            navigate("/dashboard");
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Start shortening links in less than a minute."
        >
            <form onSubmit={handleSubmit} className="space-y-5">

                <div className="space-y-2">
                    <Label htmlFor="name">
                        Name
                    </Label>

                    <div className="relative">
                        <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                        <Input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your name"
                            className="h-11 pl-9"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                </div>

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
                            autoComplete="new-password"
                            placeholder="At least 6 characters"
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
                    disabled={isRegistering}
                >
                    {isRegistering && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isRegistering ? "Creating account..." : "Create account"}
                </Button>

                <p className="text-center text-sm text-slate-500">
                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="font-semibold text-blue-600 hover:underline"
                    >
                        Sign in
                    </Link>
                </p>

            </form>
        </AuthLayout>
    );
};

export default RegisterPage;
