import { Pool } from 'pg';
export const connectionString = 'postgresql://neondb_owner:npg_XqyZSUgi7Gk6@ep-withered-mouse-a1zcwits-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';
export const pool = new Pool({
    connectionString: connectionString,
});
(async () => {
    try {
        const client = await pool.connect();
        console.log('✅ Kết nối PostgreSQL thành công');
        client.release();
    } catch (err) {
        console.error('❌ Không thể kết nối PostgreSQL');
        console.error(err.message);
        process.exit(1); // dừng server luôn
    }
})();