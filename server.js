const express = require('express');
const path = require('path');
const mongoose = require('mongoose'); // Nayi dependency add ho gayi

const app = express();
const PORT = 3000;

// ==========================================
// 1. DATABASE CONNECTION
// ==========================================
// ⚠️ CHNAGE THIS: "YOUR_PASSWORD" ki jagah wo password likho jo tumne save kiya tha!
const dbURI = 'mongodb+srv://hamza:Hamza12@cluster0.xytfl53.mongodb.net/hamzaClinic?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(dbURI, { family: 4 }) // <--- Yahan family: 4 add kiya hai
    .then(() => console.log('MongoDB successfully connect ho gaya hai! 🎉'))
    .catch((err) => console.log('Database connection error:', err));

// ==========================================
// 2. MIDDLEWARES & STATIC FILES
// ==========================================
app.use(express.static(path.join(__dirname, 'PUBLIC')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// ==========================================
// 3. DATABASE SCHEMA & MODEL
// ==========================================
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    doctor: String,
    number: String,
    message: String,
    date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);


// ==========================================
// 4. ROUTES (FRONTEND & API)
// ==========================================

app.post('/submit-contact', async (req, res) => {
    try {
        const newContact = new Contact({
            name: req.body.name,
            email: req.body.email,
            doctor: req.body.doctor,
            number: req.body.number,
            message: req.body.message
        });

        await newContact.save();
        console.log("🎉 Data successfully MongoDB mein save ho gaya hai!");

        // Ek dum professional, colorful aur attractive UI response
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Success | Hamza Clinic</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap');
                    
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                        font-family: 'Montserrat', sans-serif;
                    }
                    body {
                        /* Ek vibrant medical/clinic professional gradient background */
                        background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        overflow: hidden;
                    }
                    .card {
                        background: white;
                        padding: 50px 40px;
                        border-radius: 24px;
                        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
                        text-align: center;
                        max-width: 480px;
                        width: 90%;
                        transform: translateY(0);
                        transition: all 0.4s ease;
                    }
                    .icon-box {
                        width: 90px;
                        height: 90px;
                        background: linear-gradient(135deg, #2af598 0%, #009efd 100%);
                        color: white;
                        border-radius: 50%;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 45px;
                        font-weight: bold;
                        margin: 0 auto 25px;
                        box-shadow: 0 10px 20px rgba(42, 245, 152, 0.3);
                    }
                    h1 {
                        color: #0056b3;
                        font-size: 32px;
                        font-weight: 700;
                        margin-bottom: 12px;
                    }
                    p {
                        color: #555;
                        font-size: 16px;
                        line-height: 1.6;
                        margin-bottom: 30px;
                    }
                    .highlight {
                        color: #0072ff;
                        font-weight: 600;
                    }
                    .btn {
                        display: inline-block;
                        padding: 14px 35px;
                        background: linear-gradient(135deg, #0072ff 0%, #00c6ff 100%);
                        color: white;
                        text-decoration: none;
                        border-radius: 50px;
                        font-weight: 600;
                        letter-spacing: 0.5px;
                        transition: all 0.3s ease;
                        box-shadow: 0 8px 20px rgba(0, 114, 255, 0.3);
                        border: none;
                        cursor: pointer;
                    }
                    .btn:hover {
                        transform: translateY(-3px);
                        box-shadow: 0 12px 25px rgba(0, 114, 255, 0.4);
                    }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="icon-box">✓</div>
                    <h1>Thank You!</h1>
                    <p>Apka appointment data <span class="highlight">Hamza Clinic</span> ke database mein secure save ho chuka hai. Hum jald hi apse raabta karenge.</p>
                    <a href="/" class="btn">Back to Homepage</a>
                </div>
            </body>
            </html>
        `);
    } catch (err) {
        console.log("Data save krnay mein masla aya:", err);
        res.status(500).send("Server Error! Data save nahi ho saka.");
    }
});
// ==========================================
// 5. SERVER START
// ==========================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));