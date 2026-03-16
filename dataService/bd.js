const {Pool} = require("pg");
const pool = new Pool({
    user: "postgres",
    password: "LehaLeha",
    host: "localhost",
    port: 5432,
});

module.exports = pool;