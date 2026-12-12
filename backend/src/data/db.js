const { Pool } = require('pg');

const pool = new Pool({
    host: '127.0.0.1',
    port: 13000,
    user: 'postgres',
    password: '123',
    database: 'url_shorter'
});

module.exports = pool;