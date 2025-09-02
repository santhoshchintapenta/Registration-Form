// validate.js
// Client-side validation for the student registration form
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('registrationForm');
    form.addEventListener('submit', function (e) {
        let valid = true;
        let messages = [];

        // Roll no. validation
        const rollno = form.elements['rollno'];
        if (!rollno.value.trim()) {
            valid = false;
            messages.push('Roll no. is required.');
        }

        // Student name validation
        const firstname = form.elements['firstname'];
        const lastname = form.elements['lastname'];
        if (!firstname.value.trim()) {
            valid = false;
            messages.push('First name is required.');
        }
        if (!lastname.value.trim()) {
            valid = false;
            messages.push('Last name is required.');
        }

        // Father's name validation
        const fathername = form.elements['fathername'];
        if (!fathername.value.trim()) {
            valid = false;
            messages.push("Father's name is required.");
        }

        // Date of Birth validation
        const dob = form.elements['dob'];
        if (!dob.value) {
            valid = false;
            messages.push('Date of Birth is required.');
        }

        // Mobile no. validation
        const mobileno = form.elements['mobileno'];
        if (!/^\d{10}$/.test(mobileno.value)) {
            valid = false;
            messages.push('Mobile number must be 10 digits.');
        }

        // Email validation
        const email = form.elements['email'];
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            valid = false;
            messages.push('Valid email is required.');
        }

        // Password validation
        const password = form.elements['password'];
        if (password.value.length < 6) {
            valid = false;
            messages.push('Password must be at least 6 characters.');
        }

        // Gender validation
        const gender = form.querySelector('input[name="gender"]:checked');
        if (!gender) {
            valid = false;
            messages.push('Gender is required.');
        }

        // Department validation (at least one checked)
        const departments = form.querySelectorAll('input[name="department"]:checked');
        if (departments.length === 0) {
            valid = false;
            messages.push('Select at least one department.');
        }

        // Course validation
        const course = form.elements['course'];
        if (!course.value) {
            valid = false;
            messages.push('Select a course.');
        }

        // Photo validation
        const photo = form.elements['photo'];
        if (!photo.value) {
            valid = false;
            messages.push('Student photo is required.');
        }

        // City validation
        const city = form.elements['city'];
        if (!city.value.trim()) {
            valid = false;
            messages.push('City is required.');
        }

        // Address validation
        const address = form.elements['address'];
        if (!address.value.trim()) {
            valid = false;
            messages.push('Address is required.');
        }

        // Display errors (alert for now, as no error div in table layout)
        if (!valid) {
            e.preventDefault();
            alert(messages.join('\n'));
        }
    });
});
