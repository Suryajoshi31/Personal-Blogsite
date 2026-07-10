const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "blogplatform",
    password: "surya",
    port: 5432,
});

module.exports = pool;