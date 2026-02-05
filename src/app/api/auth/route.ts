// Route này dùng để điều hướng sang login/signup
// Sử dụng: /api/auth/login hoặc /api/auth/signup

export async function GET() {
    return Response.json(
        { message: 'Vui lòng sử dụng /api/auth/login hoặc /api/auth/signup' },
        { status: 400 }
    );
}
