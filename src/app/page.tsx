"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col gap-6 border p-8 rounded w-80">
        <h1 className="text-3xl font-bold text-center">Chào mừng</h1>

        <p className="text-center text-gray-600">
          Vui lòng chọn một trong các tùy chọn dưới đây
        </p>

        <Link
          href="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 text-center rounded font-semibold transition"
        >
          Đăng Nhập
        </Link>

        <Link
          href="/signup"
          className="bg-green-600 hover:bg-green-700 text-white p-3 text-center rounded font-semibold transition"
        >
          Đăng Ký
        </Link>
      </div>
    </main>
  );
}
