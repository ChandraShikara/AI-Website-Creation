document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Skill progress bar animation
    const skillsSection = document.getElementById('skills');
    const progressBarFills = document.querySelectorAll('.progress-bar-fill');

    const animateProgressBars = () => {
        progressBarFills.forEach(fill => {
            const width = fill.style.width; // Get the target width from inline style
            fill.style.width = '0%'; // Reset to 0 for animation
            setTimeout(() => {
                fill.style.width = width; // Animate to target width
            }, 100); // Small delay to ensure reset takes effect
        });
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                observer.unobserve(skillsSection); // Stop observing once animated
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the section is visible

    if (skillsSection) {
        observer.observe(skillsSection);
    }

    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');
    const formSuccessMessage = document.getElementById('form-success-message');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(input, errorElement, errorMessage, regex = null) {
        if (input.value.trim() === '') {
            errorElement.textContent = errorMessage;
            errorElement.classList.add('visible');
            return false;
        } else if (regex && !regex.test(input.value.trim())) {
            errorElement.textContent = 'Please enter a valid email address.';
            errorElement.classList.add('visible');
            return false;
        } else {
            errorElement.textContent = '';
            errorElement.classList.remove('visible');
            return true;
        }
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual form submission

        const isNameValid = validateField(nameInput, nameError, 'Name cannot be empty.');
        const isEmailValid = validateField(emailInput, emailError, 'Email cannot be empty.', emailRegex);
        const isSubjectValid = validateField(subjectInput, subjectError, 'Subject cannot be empty.');
        const isMessageValid = validateField(messageInput, messageError, 'Message cannot be empty.');

        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // If all fields are valid, simulate form submission
            console.log('Form Submitted!', {
                name: nameInput.value,
                email: emailInput.value,
                subject: subjectInput.value,
                message: messageInput.value
            });

            formSuccessMessage.textContent = 'Thank you for your message! I will get back to you soon.';
            formSuccessMessage.classList.add('visible');
            contactForm.reset(); // Clear the form

            // Hide success message after a few seconds
            setTimeout(() => {
                formSuccessMessage.classList.remove('visible');
            }, 5000);

        } else {
            formSuccessMessage.classList.remove('visible');
            // If validation fails, ensure error messages are visible
            // This is handled by validateField, but good to ensure
            console.log('Form validation failed.');
        }
    });

    // Real-time validation on input blur
    nameInput.addEventListener('blur', () => validateField(nameInput, nameError, 'Name cannot be empty.'));
    emailInput.addEventListener('blur', () => validateField(emailInput, emailError, 'Email cannot be empty.', emailRegex));
    subjectInput.addEventListener('blur', () => validateField(subjectInput, subjectError, 'Subject cannot be empty.'));
    messageInput.addEventListener('blur', () => validateField(messageInput, messageError, 'Message cannot be empty.'));
});