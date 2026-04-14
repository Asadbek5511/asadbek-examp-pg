import { Pool } from "pg";
   

export const pool= new Pool({
    host:process.env.PG_HOST,
    port:Number(process.env.PG_PORT),
    user:process.env.PG_USER,
    password:process.env.PG_PASSWORD,
    database:process.env.PG_DBNAME,
    max:20,
    idleTimeoutMillis:30_000,
    connectionTimeoutMillis:2000

})
