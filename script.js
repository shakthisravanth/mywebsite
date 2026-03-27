// Simple script for interactivity

document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('banner');
    const closeBannerBtn = document.getElementById('closeBanner');
    const leadForm = document.getElementById('leadForm');

    // Close banner functionality
    if (closeBannerBtn && banner) {
        closeBannerBtn.addEventListener('click', () => {
            banner.style.display = 'none';
        });
    }

    // Form submission handling
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('email');
            const phoneInput = document.getElementById('phone');
            
            // 1. Phone validation: exactly 10 digits
            const phoneValue = phoneInput.value.trim();
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(phoneValue)) {
                alert('Please enter a valid 10-digit phone number.');
                phoneInput.focus();
                return;
            }
            
            // 2. Gmail validation: must end with @gmail.com
            const emailValue = emailInput.value.trim().toLowerCase();
            if (!emailValue.endsWith('@gmail.com')) {
                alert('Please enter a valid Gmail address (e.g., user@gmail.com).');
                emailInput.focus();
                return;
            }
            
            // Collect form data
            const formData = new FormData(leadForm);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Form Submitted:', data);
            
            // Simulate success
            const submitBtn = leadForm.querySelector('button');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'REGISTERING...';
            
            setTimeout(() => {
                submitBtn.style.backgroundColor = '#4BB31A';
                submitBtn.style.color = 'white';
                submitBtn.textContent = 'SUCCESSFULLY REGISTERED!';
                
                // Reset after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    submitBtn.textContent = originalText;
                    leadForm.reset();
                }, 3000);
            }, 1000);
        });
    }

    // Scroll animation for feature cards
    const cards = document.querySelectorAll('.feature-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
