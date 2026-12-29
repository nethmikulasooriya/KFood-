import express from 'express';
import bodyparser from 'body-parser';
import mongoose from 'mongoose';
import dotenv from 'dotenv';    
import dns from 'node:dns';// Use a custom DNS server because the default DNS failed to resolve the MongoDB cluster address.

dotenv.config();

if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(','));
}

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB');
}).catch((error) => {
    console.log('MongoDB connection failed:', error.message);
});

const app = express();
app.use(bodyparser.json());

app.get('/', (req, res) => {
    res.send('Welcome to KFood Ramen Store!');
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
