require('dotenv').config();
const express = require('express');
const ejs = require('ejs');
const path = require('path');

const DatabaseConnection = require('./app/config/dbCon');
const app = express();
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended:true }));

DatabaseConnection();


app.use(express.static('public'));

const aggregationRoutes = require('./app/routes/aggregationRoutes');
app.use(aggregationRoutes);


const port = 5005;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});