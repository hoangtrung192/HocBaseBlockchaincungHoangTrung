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
            const query = 'SELECT * FROM "user" WHERE "username" = $1 AND "password" = $2';
            const res = await client.query(query, [email, password]);

            if (res.rows.length > 0) {
                return Response.json(
                    { message: 'Đăng nhập thành công', success: true },
                    { status: 200 }
                );
            } else {
                return Response.json(
                    { message: 'Tài khoản hoặc mật khẩu không đúng', success: false },
                    { status: 401 }
                );
            }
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
