import express from 'express';
import bodyparser from 'body-parser';
const app = express();
app.use(bodyparser.json());

app.get('/', (req, res) => {
    res.send('Welcome to KFood Ramen Store!');
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});