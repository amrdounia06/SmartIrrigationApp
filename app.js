const express = require('express');
const app = express();

const irrigationRoute = require('./routes/irrigation');
const sensorRoute = require('./routes/sensor');

app.use('/irrigation', irrigationRoute);
app.use('/sensor', sensorRoute);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
