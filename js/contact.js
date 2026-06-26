/**
 * YAHIA AZAB PORTFOLIO - CONTACT FORM CONTROLLER
 * Integrates form validation, Formspree messaging endpoint, loading states, and fallback error notifications.
 */

// Production Configuration: Customize the Formspree endpoint ID here
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgopkzv"; // Replace with your Formspree form ID

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const successAlert = document.getElementById('contact-success-alert');
    const submitBtn = document.getElementById('contact-submit-btn');
    
    if (!contactForm || !submitBtn) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Clear previous alerts if any
        if (successAlert) {
            successAlert.classList.add('d-none');
            successAlert.classList.remove('alert-success', 'alert-danger');
        }

        // Validate form fields
        if (!contactForm.checkValidity()) {
            contactForm.classList.add('was-validated');
            return;
        }

        // Form is valid: Process submission
        const originalBtnContent = submitBtn.innerHTML;
        
        // Toggle Loading State
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending Message...';

        // Extract values
        const nameVal = document.getElementById('contact-name').value;
        const emailVal = document.getElementById('contact-email').value;
        const subjectVal = document.getElementById('contact-subject').value;
        const messageVal = document.getElementById('contact-message').value;

        const formData = {
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal
        };

        try {
            // Fetch Submission to Formspree
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                // Success Scenario
                handleSuccess();
            } else {
                // Server responded with error status
                handleError("Server Error during transmission. Please try emailing directly.");
            }
        } catch (error) {
            // Network failure / Offline scenario
            handleError("Connection failed. Check your internet connection or email directly.");
        } finally {
            // Restore Submit Button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
        }
    });

    function handleSuccess() {
        if (successAlert) {
            successAlert.className = 'alert alert-success mb-4';
            successAlert.innerHTML = '<i class="fa-solid fa-circle-check me-2"></i>Message sent successfully! Yahia will get back to you shortly.';
            successAlert.classList.remove('d-none');
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        // Reset form inputs and validations
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Auto-hide alert after 7 seconds
        setTimeout(() => {
            if (successAlert) {
                successAlert.classList.add('d-none');
            }
        }, 7000);
    }

    function handleError(friendlyMsg) {
        if (successAlert) {
            successAlert.className = 'alert alert-danger mb-4';
            successAlert.innerHTML = `<i class="fa-solid fa-triangle-exclamation me-2"></i>Oops! ${friendlyMsg} (<a href="mailto:yahiaazab111@gmail.com" class="alert-link text-decoration-underline">yahiaazab111@gmail.com</a>)`;
            successAlert.classList.remove('d-none');
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

window.initContactForm = initContactForm;
