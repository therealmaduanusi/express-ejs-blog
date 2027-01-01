import pg from "pg";
import env from "dotenv"
env.config()
// const db = new  pg.Pool({
//     user: process.env.PG_USER,
//     host: process.env.PG_HOST,
//     database: process.env.PG_DATABASE,
//     password: process.env.PG_PASSWORD,
//     port: process.env.PG_PORT || 5432,
//     // ssl: { rejectUnauthorized: false },
// })
const db = new pg.Pool({
    connectionString: process.env.DATABASE_URL
})
// console.log('hello');
export default db;