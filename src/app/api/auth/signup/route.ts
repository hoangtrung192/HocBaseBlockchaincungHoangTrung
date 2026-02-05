import { pool } from '@/data/connect';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        if (!email || !password) {
            return Response.json(
                { message: 'Email và password không được để trống' },
                { status: 400 }
            );
        }

        const client = await pool.connect();
        try {
            // Kiểm tra tài khoản đã tồn tại chưa
            const checkQuery = 'SELECT * FROM "user" WHERE "username" = $1';
            const checkRes = await client.query(checkQuery, [email]);

            if (checkRes.rows.length > 0) {
                return Response.json(
                    { message: 'Tài khoản này đã tồn tại', success: false },
                    { status: 400 }
                );
            }

            // Thêm user mới
            const insertQuery = 'INSERT INTO "user" (username, password) VALUES ($1, $2)';
            await client.query(insertQuery, [email, password]);

            return Response.json(
                { message: 'Đăng ký thành công', success: true },
                { status: 201 }
            );
        } finally {
            client.release();
        }
    } catch (err) {
        console.error('Lỗi server:', err);
        return Response.json(
            { message: 'Lỗi server', error: err.message },
            { status: 500 }
        );
    }
}
