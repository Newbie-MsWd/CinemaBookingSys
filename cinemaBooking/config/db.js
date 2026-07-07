const oracledb = require('oracledb');

async function getConnection() {
    try {
        const connection = await oracledb.getConnection({
            user: "C##PROJECTS",
            password: "123",
            connectString: "localhost:1521/orcl"
        });
        console.log('Connected to Oracle Database');
        return connection;
    } catch (err) {
        console.error('Error connecting to Oracle Database:', err);
    }
}

module.exports = getConnection;