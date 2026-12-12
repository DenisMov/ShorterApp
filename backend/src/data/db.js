const { Pool } = require('pg');
const pool = new Pool({
    host: 'db',          // Docker Compose service name
    port: 5432,
    user: 'username',
    password: 'password',
    database: 'url_shorter'
});
module.exports = pool;