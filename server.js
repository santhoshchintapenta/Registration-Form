// server.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const PORT = 3000;

// Set up multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.post('/register', upload.single('photo'), (req, res) => {
    const formData = req.body;
    const fileData = req.file;
    console.log('--- Student Registration Data ---');
    console.log('Roll no.:', formData.rollno);
    console.log('Student name:', formData.firstname, formData.lastname);
    console.log("Father's name:", formData.fathername);
    console.log('Date of birth:', formData.dob);
    console.log('Mobile no.:', formData.mobileno);
    console.log('Email id:', formData.email);
    console.log('Password:', formData.password);
    console.log('Gender:', formData.gender);
    console.log('Department:', formData.department);
    console.log('Course:', formData.course);
    if (fileData) {
        console.log('Uploaded File:', fileData.originalname, '->', fileData.path);
    }
    console.log('City:', formData.city);
    console.log('Address:', formData.address);
    res.send('<h2>Registration Successful!</h2><p>Thank you for registering, ' + (formData.firstname || 'Student') + '.</p>');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
