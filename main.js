/* ==========================================================================
   Tails Paradise - Interactive Scripting (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Sticky Header & Scroll Spy
    // ==========================================
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Header effect
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlight on scroll (Scroll Spy)
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset header height
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });


    // ==========================================
    // 2. Mobile Menu Drawer Navigation
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinksContainer.classList.toggle('open');
            // Toggle hamburger icon animation
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = navLinksContainer.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
            spans[1].style.opacity = navLinksContainer.classList.contains('open') ? '0' : '1';
            spans[2].style.transform = navLinksContainer.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navLinksContainer.classList.contains('open') && !navLinksContainer.contains(e.target) && e.target !== hamburger) {
                closeMobileMenu();
            }
        });

        // Close menu when clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }

    function closeMobileMenu() {
        if (navLinksContainer) {
            navLinksContainer.classList.remove('open');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }


    // ==========================================
    // 3. Before/After Image Comparison Slider
    // ==========================================
    const slider = document.getElementById('before-after-slider');
    const afterImgContainer = document.getElementById('after-img-container');
    const beforeImgContainer = document.querySelector('.img-before-container');
    const handle = document.getElementById('slider-handle');

    if (slider && afterImgContainer && beforeImgContainer && handle) {
        const afterImg = afterImgContainer.querySelector('img');
        const beforeImg = beforeImgContainer.querySelector('img');
        let isDragging = false;

        // Keep both images stretched to the full width of the slider box to align pixels
        const adjustImageSizes = () => {
            const containerWidth = slider.offsetWidth;
            if (afterImg) afterImg.style.width = `${containerWidth}px`;
            if (beforeImg) beforeImg.style.width = `${containerWidth}px`;
        };
        
        adjustImageSizes();
        window.addEventListener('resize', adjustImageSizes);

        const moveSlider = (clientX) => {
            const rect = slider.getBoundingClientRect();
            const positionX = clientX - rect.left;
            let percentage = (positionX / rect.width) * 100;

            // Constrain limits
            if (percentage < 0) percentage = 0;
            if (percentage > 100) percentage = 100;

            // Move handle and clip after-image container
            handle.style.left = `${percentage}%`;
            afterImgContainer.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
        };

        // Desktop Events
        handle.addEventListener('mousedown', (e) => {
            e.preventDefault();
            isDragging = true;
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveSlider(e.clientX);
        });

        // Mobile Touch Events
        handle.addEventListener('touchstart', (e) => {
            isDragging = true;
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        slider.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            if (e.touches[0]) {
                moveSlider(e.touches[0].clientX);
            }
        });

        // Click on slider to move it instantly
        slider.addEventListener('click', (e) => {
            if (e.target === handle || handle.contains(e.target)) return;
            moveSlider(e.clientX);
        });
    }


    // ==========================================
    // 4. FAQ Accordions
    // ==========================================
    const faqCards = document.querySelectorAll('.faq-card');

    faqCards.forEach(card => {
        const questionBtn = card.querySelector('.faq-question-btn');
        const answerPanel = card.querySelector('.faq-answer-panel');

        if (questionBtn && answerPanel) {
            questionBtn.addEventListener('click', () => {
                const isActive = card.classList.contains('active');

                // Close all other FAQs
                faqCards.forEach(c => {
                    c.classList.remove('active');
                    c.querySelector('.faq-answer-panel').style.maxHeight = null;
                });

                // Toggle state of this FAQ card
                if (!isActive) {
                    card.classList.add('active');
                    answerPanel.style.maxHeight = `${answerPanel.scrollHeight}px`;
                }
            });
        }
    });


    // ==========================================
    // 5. Interactive Multi-Step Booking Wizard
    // ==========================================
    const bookingModal = document.getElementById('bookingModal');
    const openBookingBtns = document.querySelectorAll('.open-booking-btn');
    const modalCloseBtn = document.getElementById('modalClose');
    
    const btnWizardNext = document.getElementById('btnNext');
    const btnWizardPrev = document.getElementById('btnPrev');
    const modalFooter = document.getElementById('modalFooter');
    
    const wizardForm = document.getElementById('bookingWizardForm');
    const stepContents = document.querySelectorAll('.wizard-step-content');
    const stepItems = document.querySelectorAll('.wizard-step-item');
    
    let currentStep = 1;
    let selectedService = 'Dog Grooming';
    let selectedTimeSlot = '09:00 AM';

    // Open Modal
    openBookingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Pre-select service based on button data attribute
            const serviceAttr = btn.getAttribute('data-service');
            if (serviceAttr) {
                selectedService = serviceAttr;
                const optCards = document.querySelectorAll('.service-opt-card');
                optCards.forEach(card => {
                    card.classList.remove('selected');
                    if (card.getAttribute('data-value') === selectedService) {
                        card.classList.add('selected');
                    }
                });
            }
            
            // Set calendar min date to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const dateInput = document.getElementById('b-date');
            if (dateInput) {
                dateInput.value = tomorrow.toISOString().split('T')[0];
                dateInput.min = tomorrow.toISOString().split('T')[0];
            }

            bookingModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal
    const closeModal = () => {
        bookingModal.classList.remove('open');
        document.body.style.overflow = 'auto';
        setTimeout(resetBookingWizard, 300);
    };

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeModal();
    });

    // Step 1: Service selection cards
    const serviceCards = document.querySelectorAll('.service-opt-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            serviceCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedService = card.getAttribute('data-value');
        });
    });

    // Step 2: Time slot selection
    const timeSlotBtns = document.querySelectorAll('.time-slot-btn');
    timeSlotBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timeSlotBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedTimeSlot = btn.getAttribute('data-value');
        });
    });

    // Next button
    if (btnWizardNext) {
        btnWizardNext.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                if (currentStep < 3) {
                    currentStep++;
                    updateWizardStep();
                } else if (currentStep === 3) {
                    currentStep = 4;
                    populateSummary();
                    updateWizardStep();
                }
            }
        });
    }

    // Previous button
    if (btnWizardPrev) {
        btnWizardPrev.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateWizardStep();
            }
        });
    }

    // Step validation helper
    function validateStep(step) {
        if (step === 1) {
            return selectedService !== '';
        }
        if (step === 2) {
            const dateVal = document.getElementById('b-date').value;
            if (!dateVal) {
                alert('Please select a date for your session.');
                return false;
            }
            return selectedTimeSlot !== '';
        }
        if (step === 3) {
            const petName = document.getElementById('b-pet-name').value;
            const ownerName = document.getElementById('b-owner-name').value;
            const phone = document.getElementById('b-phone').value;

            if (!petName || !ownerName || !phone) {
                alert('Please fill out all required details (Pet Name, Your Name, and Phone Number).');
                return false;
            }
            if (phone.replace(/[^0-9]/g, '').length < 10) {
                alert('Please enter a valid 10-digit phone number.');
                return false;
            }
            return true;
        }
        return true;
    }

    // Update wizard elements
    function updateWizardStep() {
        stepContents.forEach(pane => {
            const paneStep = parseInt(pane.getAttribute('data-step'));
            if (paneStep === currentStep) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });

        stepItems.forEach(item => {
            const itemStep = parseInt(item.getAttribute('data-step'));
            item.classList.remove('active', 'completed');
            if (itemStep === currentStep) {
                item.classList.add('active');
            } else if (itemStep < currentStep) {
                item.classList.add('completed');
            }
        });

        // Hide/Show wizard navigation buttons
        if (currentStep === 1) {
            btnWizardPrev.style.visibility = 'hidden';
            btnWizardNext.innerHTML = 'Next <i class="fa-solid fa-arrow-right"></i>';
        } else if (currentStep === 2 || currentStep === 3) {
            btnWizardPrev.style.visibility = 'visible';
            btnWizardNext.innerHTML = currentStep === 3 ? 'Confirm Booking <i class="fa-solid fa-check"></i>' : 'Next <i class="fa-solid fa-arrow-right"></i>';
        } else if (currentStep === 4) {
            modalFooter.style.display = 'none';
        }
    }

    // Populate summary fields
    function populateSummary() {
        const dateVal = document.getElementById('b-date').value;
        const petName = document.getElementById('b-pet-name').value;
        const phone = document.getElementById('b-phone').value;

        const dateObj = new Date(dateVal);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });

        document.getElementById('summary-service').innerText = selectedService;
        document.getElementById('summary-datetime').innerText = `${formattedDate} at ${selectedTimeSlot}`;
        document.getElementById('summary-pet').innerText = petName;
        document.getElementById('summary-phone').innerText = phone;
    }

    // Reset wizard form state
    function resetBookingWizard() {
        currentStep = 1;
        selectedService = 'Dog Grooming';
        selectedTimeSlot = '09:00 AM';
        
        wizardForm.reset();
        
        serviceCards.forEach(c => c.classList.remove('selected'));
        if (serviceCards[0]) serviceCards[0].classList.add('selected');
        
        timeSlotBtns.forEach(b => b.classList.remove('selected'));
        if (timeSlotBtns[0]) timeSlotBtns[0].classList.add('selected');

        modalFooter.style.display = 'flex';
        updateWizardStep();
    }

});
