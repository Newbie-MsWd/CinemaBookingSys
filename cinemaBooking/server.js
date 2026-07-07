const express = require('express');
const oracledb = require('oracledb');
const getConnection = require('./config/db');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const connection = await getConnection();
    const result = await connection.execute(
        'SELECT * FROM USERS WHERE USERNAME = :username AND PASSWORD = :password',
        [username, password],
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    await connection.close();

    if (result.rows.length == 0) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }

    const user = result.rows[0];
    res.send({ message: 'Login successful', name: user.NAME, role: user.ROLE });
});

app.get('/api/Users', async (req, res) => {
    const connection = await getConnection();
    const result = await connection.execute('SELECT * FROM USERS', [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
    res.json(result.rows);
    await connection.close();
});

app.get('/api/movies', async (req, res) => {
    const connection = await getConnection();
    const result = await connection.execute('SELECT * FROM MOVIES', [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
    res.json(result.rows);
    await connection.close();
});

app.post('/api/movies', async (req, res) => {
    const { title, genre, rating } = req.body;
    const connection = await getConnection();
    await connection.execute(
        `INSERT INTO Movies (TITLE, GENRE, RATING) VALUES (:title, :genre, :rating)`,
        [title, genre, rating],
        { autoCommit: true } 
    );
    await connection.close();
    res.status(201).send({ message: 'Movie added' });
});

app.get('/api/halls', async (req, res) => {
    const connection = await getConnection();
    const result = await connection.execute('SELECT * FROM HALLS', [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
    res.json(result.rows);
    await connection.close();
});

app.get('/api/showtimes', async (req, res) => {
    const connection = await getConnection();
    const result = await connection.execute(
        `SELECT s.SHOWTIMEID, m.TITLE AS MOVIE_TITLE, h.HALLNAME, s.SHOWDATETIME, m.PRICE
         FROM Showtimes s
         JOIN Movies m ON s.MOVIEID = m.MOVIEID
         JOIN Halls h ON s.HALLID = h.HALLID`,
        [],
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
    await connection.close();
});

app.get('/api/bookings', async (req, res) => {
    const connection = await getConnection();
    const result = await connection.execute(
        `SELECT b.BOOKINGID, u.NAME AS USER_NAME, m.TITLE AS MOVIE_TITLE, s.SHOWDATETIME, b.SEATNUMBER, b.BOOKINGSTATUS
         FROM Bookings b
         JOIN Users u ON b.USERID = u.USERID
         JOIN Showtimes s ON b.SHOWTIMEID = s.SHOWTIMEID
         JOIN Movies m ON s.MOVIEID = m.MOVIEID`,
        [],
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
    await connection.close();
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});