document.addEventListener('DOMContentLoaded', () => {
    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            let valid = true;
            let msg = '';
            if (!contactForm.name.value) {
                msg += 'Name is required. ';
                valid = false;
            }
            if (!contactForm.email.value.match(/^[\w.-]+@[\w.-]+\.\w{2,4}$/)) {
                msg += 'Enter a valid email. ';
                valid = false;
            }
            if (!contactForm.type.value) {
                msg += 'Select message type. ';
                valid = false;
            }
            if (!contactForm.message.value) {
                msg += 'Message cannot be empty. ';
                valid = false;
            }
            if (!valid) {
                e.preventDefault();
                document.getElementById('contactFormMsg').textContent = msg;
                document.getElementById('contactFormMsg').style.color = 'red';
            }
        });
    }

    // Donation Form Validation
    const donationForm = document.getElementById('donationForm');
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            let valid = true;
            let msg = '';
            if (!donationForm.donorName.value) {
                msg += 'Name is required. ';
                valid = false;
            }
            if (!donationForm.donorEmail.value.match(/^[\w.-]+@[\w.-]+\.\w{2,4}$/)) {
                msg += 'Valid email needed. ';
                valid = false;
            }
            if (!donationForm.donationType.value) {
                msg += 'Select type of support. ';
                valid = false;
            }
            if (!donationForm.amount.value) {
                msg += 'Amount/Details required. ';
                valid = false;
            }
            if (!valid) {
                e.preventDefault();
                document.getElementById('donationFormMsg').textContent = msg;
                document.getElementById('donationFormMsg').style.color = 'red';
            }
        });
    }
});
