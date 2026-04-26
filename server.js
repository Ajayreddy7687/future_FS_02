const express = require('express');
const cors = require('cors');
const { setupDatabase } = require('./database');
const { authRouter } = require('./routes/auth');
const leadsRouter = require('./routes/leads');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/leads', leadsRouter);

// Initialize DB and start server
setupDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Failed to start server:', err);
});
