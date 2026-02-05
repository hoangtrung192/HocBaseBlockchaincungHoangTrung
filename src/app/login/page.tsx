"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (data.success) {
                alert("Đăng nhập thành công!");
                // Có thể chuyển hướng sang trang dashboard
            } else {
                alert(data.message);
            }
        } catch (err) {
            alert("Lỗi server");
        }

        setLoading(false);
    };

    return (
        <main className="flex min-h-screen items-center justify-center">
            <div className="flex flex-col gap-4 border p-6 rounded w-80">
                <h1 className="text-2xl font-bold text-center">Đăng Nhập</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        placeholder="Email/Tài khoản"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border p-2 rounded"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border p-2 rounded"
                        required
                    />

                    <button
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-2 rounded font-semibold transition"
                    >
                        {loading ? "Đang xử lý..." : "Đăng Nhập"}
                    </button>
                </form>

                <p className="text-center text-sm">
                    Chưa có tài khoản?{" "}
                    <Link href="/signup" className="text-blue-600 hover:underline font-semibold">
                        Đăng ký ngay
                    </Link>
                </p>

                <Link href="/" className="text-center text-gray-600 hover:text-gray-800 text-sm">
                    Quay lại trang chủ
                </Link>
            </div>
        </main>
    );
}
