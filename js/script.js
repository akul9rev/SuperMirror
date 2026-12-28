// Super.so Clone - JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Super.so Clone loaded successfully!');
    
    // Initialize all features
    initNavigation();
    initAnimations();
    initInteractiveElements();
    initScrollEffects();
    initCardAnimations();
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Highlight current page in navigation
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.backgroundColor = 'rgba(255,255,255,0.3)';
        }
    });
    
    // Add smooth scrolling for internal links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add loading effect
            this.style.opacity = '0.7';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 200);
        });
    });
}

// Animation enhancements
function initAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    });
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Interactive elements
function initInteractiveElements() {
    // Add hover effects to sections
    document.querySelectorAll('section').forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        });
    });
    
    // Add click effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255,255,255,0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = e.offsetX + 'px';
            ripple.style.top = e.offsetY + 'px';
            ripple.style.width = ripple.style.height = '20px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Page-specific functionality
function initPageSpecific() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
            initHomepage();
            break;
        case 'features.html':
            initFeaturesPage();
            break;
        case 'pricing.html':
            initPricingPage();
            break;
    }
}

// Homepage specific functions
function initHomepage() {
    console.log('Homepage initialized');
    // Add homepage specific functionality here
}

// Features page specific functions
function initFeaturesPage() {
    console.log('Features page initialized');
    
    // Initialize FAQ functionality
    initFAQToggle();
    
    // Initialize feature card animations
    initFeatureCardAnimations();
    
    // Initialize feature card modals
    initFeatureModals();
    
    // Initialize CTA button
    initCTAButton();
}

// FAQ Toggle functionality
function initFAQToggle() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggle = item.querySelector('.faq-toggle');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherToggle = otherItem.querySelector('.faq-toggle');
                    if (otherAnswer) otherAnswer.style.display = 'none';
                    if (otherToggle) otherToggle.textContent = '+';
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                if (answer) answer.style.display = 'none';
                if (toggle) toggle.textContent = '+';
            } else {
                item.classList.add('active');
                if (answer) answer.style.display = 'block';
                if (toggle) toggle.textContent = '×';
            }
        });
    });
}

// Feature card animations
function initFeatureCardAnimations() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    featureCards.forEach((card, index) => {
        // Initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        observer.observe(card);
    });
}

// Feature modals functionality
function initFeatureModals() {
    const featureCards = document.querySelectorAll('.feature-card[data-feature]');
    const modal = document.getElementById('featureModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const closeBtn = document.getElementById('closeModal');
    
    // Feature data
    const featureData = {
        'performance': {
            title: 'High Performance',
            description: 'Super delivers incredible performance with lightning-fast load times under 100ms worldwide. Built on a global CDN infrastructure with advanced caching, image optimization, and modern web technologies like HTTP/2 and Brotli compression. Your visitors will experience instant page loads regardless of their location.'
        },
        'multilanguage': {
            title: 'Multi Language Support',
            description: 'Expand your reach globally with comprehensive multi-language support. Easily translate your content into multiple languages, manage localized content, and provide seamless language switching for your visitors. Perfect for international businesses and global audiences.'
        },
        'custom-design': {
            title: 'Custom Design',
            description: 'Transform your Notion pages with complete design freedom. Customize colors, fonts, layouts, and styling without writing code. Use our visual editor to match your brand perfectly, or add custom CSS for advanced customization. Make your site truly unique.'
        },
        'seo': {
            title: 'Excellent SEO',
            description: 'Dominate search rankings with built-in SEO optimization. Automatic meta tags, structured data, sitemap generation, and performance optimization. Clean URLs, fast loading times, and mobile responsiveness ensure your site ranks higher in search results.'
        },
        'domains': {
            title: 'Domains & SSL',
            description: 'Enhance your credibility and brand recognition with a custom domain. Get free SSL certificates, professional email addresses, and complete domain management. Your visitors will trust your site more with a custom domain and secure HTTPS connection.'
        },
        'rss': {
            title: 'RSS + Atom feeds',
            description: 'Streamline your audience\'s content consumption and keep them in the loop with automatic RSS and Atom feed generation. Perfect for blogs, news sites, and content-heavy websites that need to distribute content efficiently.'
        },
        'custom-code': {
            title: 'Custom Code',
            description: 'Add code to your site for extra customizability and integration options. Insert custom HTML, CSS, and JavaScript to extend functionality, add tracking codes, or integrate with third-party services seamlessly.'
        },
        'password-protection': {
            title: 'Password Protection',
            description: 'Add a layer of security by password protecting your Notion pages. Perfect for private content, member-only areas, or work-in-progress sites that need controlled access before public launch.'
        },
        'integrations': {
            title: 'Powerful Integrations',
            description: 'Extend the functionality of your site with awesome integrations. Connect with analytics tools, marketing platforms, payment processors, and hundreds of other services to supercharge your website.'
        },
        'file-upload': {
            title: 'File Upload',
            description: 'Securely Upload .txt Files for Verification, Compliance & AI Use. Enable file uploads for your visitors with secure storage, virus scanning, and easy content management. Perfect for forms and user-generated content.'
        }
    };
    
    // Add click handlers to feature cards
    featureCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const featureKey = card.getAttribute('data-feature');
            const feature = featureData[featureKey];
            
            if (feature) {
                modalTitle.textContent = feature.title;
                modalDescription.textContent = feature.description;
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
        
        // Add hover effect
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
            card.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
    });
    
    // Close modal functionality
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });
}

// CTA Button functionality
function initCTAButton() {
    const ctaButtons = document.querySelectorAll('.cta-button, .get-started-btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add click animation
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
            
            // Show alert (replace with actual sign-up functionality)
            setTimeout(() => {
                alert('Welcome to Super! Sign-up functionality would be implemented here.');
            }, 200);
        });
        
        // Add hover effects
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Pricing page specific functions
function initPricingPage() {
    console.log('Pricing page initialized');
    
    // Initialize billing toggle
    initBillingToggle();
    
    // Initialize pricing card animations
    initPricingCardAnimations();
    
    // Initialize pricing buttons
    initPricingButtons();
    
    // Initialize demo functionality
    initDemoFunctionality();
}

// Initialize page-specific features after DOM load
document.addEventListener('DOMContentLoaded', initPageSpecific);

// Scroll Effects
function initScrollEffects() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Simplified scroll effects - no parallax to avoid issues
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const previewSection = document.querySelector('.preview-section');
                
                // Only animate preview section fade-in
                if (previewSection) {
                    const rect = previewSection.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight));
                        previewSection.style.opacity = Math.max(0.5, progress);
                    }
                }
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Card Animations
function initCardAnimations() {
    const cards = document.querySelectorAll('.feature-card, .showcase-item, .template-card, .testimonial-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
}

// Enhanced button interactions
function enhanceButtons() {
    const buttons = document.querySelectorAll('.cta-button, .secondary-button, .get-started-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize enhanced features
document.addEventListener('DOMContentLoaded', enhanceButtons);

// Interactive Button Functionality
function initInteractiveButtons() {
    // Sign In Button
    const signInBtns = document.querySelectorAll('.sign-in-btn');
    signInBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('Sign In', createSignInForm());
        });
    });

    // Get Started Free Buttons
    const getStartedBtns = document.querySelectorAll('.get-started-btn, .cta-button');
    getStartedBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('Get Started Free', createSignUpForm());
        });
    });
}

// Modal System
function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal;
    
    closeBtn.addEventListener('click', () => closeModal(modal));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(modal);
    });
    
    // ESC key to close
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeModal(modal);
            document.removeEventListener('keydown', escHandler);
        }
    });
}

function closeModal(modal) {
    modal.remove();
    document.body.style.overflow = 'auto';
}

// Sign In Form
function createSignInForm() {
    return `
        <form class="auth-form" onsubmit="handleSignIn(event)">
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required placeholder="Enter your email">
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required placeholder="Enter your password">
            </div>
            <button type="submit" class="form-submit-btn">Sign In</button>
            <p class="form-footer">Don't have an account? <a href="#" onclick="showModal('Get Started Free', createSignUpForm())">Sign up for free</a></p>
        </form>
    `;
}

// Sign Up Form
function createSignUpForm() {
    return `
        <form class="auth-form" onsubmit="handleSignUp(event)">
            <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" required placeholder="Enter your full name">
            </div>
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required placeholder="Enter your email">
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required placeholder="Create a password">
            </div>
            <button type="submit" class="form-submit-btn">Get Started Free</button>
            <p class="form-footer">Already have an account? <a href="#" onclick="showModal('Sign In', createSignInForm())">Sign in</a></p>
        </form>
    `;
}

// Contact Form
function createContactForm() {
    return `
        <form class="auth-form" onsubmit="handleContactSubmit(event)">
            <div class="form-group">
                <label for="company">Company Name</label>
                <input type="text" id="company" name="company" required placeholder="Enter your company name">
            </div>
            <div class="form-group">
                <label for="email">Work Email</label>
                <input type="email" id="email" name="email" required placeholder="Enter your work email">
            </div>
            <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" placeholder="Enter your phone number">
            </div>
            <div class="form-group">
                <label for="message">Tell us about your needs</label>
                <textarea id="message" name="message" rows="4" placeholder="What are you looking to build with Super?"></textarea>
            </div>
            <button type="submit" class="form-submit-btn">Contact Founders</button>
            <p class="form-footer">We'll get back to you within 24 hours</p>
        </form>
    `;
}

// Demo Modal
function showDemoModal() {
    const demoContent = `
        <div class="demo-content">
            <h3>Experience Super in Action</h3>
            <p>See how Super transforms your Notion pages into beautiful, fast websites.</p>
            
            <div class="demo-options">
                <div class="demo-option">
                    <h4>🎥 Watch Demo Video</h4>
                    <p>See a 5-minute walkthrough of Super's key features</p>
                    <button onclick="playDemoVideo()" class="demo-btn">Watch Now</button>
                </div>
                
                <div class="demo-option">
                    <h4>🌐 View Live Examples</h4>
                    <p>Browse real websites built with Super</p>
                    <button onclick="viewLiveExamples()" class="demo-btn">View Examples</button>
                </div>
                
                <div class="demo-option">
                    <h4>📅 Schedule a Call</h4>
                    <p>Get a personalized demo with our team</p>
                    <button onclick="scheduleCall()" class="demo-btn">Schedule Call</button>
                </div>
            </div>
            
            <div class="demo-cta">
                <button onclick="showModal('Get Started Free', createSignUpForm())" class="demo-start-btn">Start Building Now</button>
            </div>
        </div>
    `;
    
    showModal('Super Demo', demoContent);
}

// Form Handlers
function handleSignIn(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simulate authentication
    showLoadingState(event.target);
    setTimeout(() => {
        alert(`Welcome back! Signed in as ${email}`);
        closeModal(document.querySelector('.modal-overlay'));
    }, 1500);
}

function handleSignUp(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simulate registration
    showLoadingState(event.target);
    setTimeout(() => {
        alert(`Welcome ${name}! Your account has been created successfully.`);
        closeModal(document.querySelector('.modal-overlay'));
    }, 1500);
}

function showLoadingState(form) {
    const submitBtn = form.querySelector('.form-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Loading...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Contact Form Handler
function handleContactSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const company = formData.get('company');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Simulate contact submission
    showLoadingState(event.target);
    setTimeout(() => {
        alert(`Thank you ${company}! We've received your message and will get back to you at ${email} within 24 hours.`);
        closeModal(document.querySelector('.modal-overlay'));
    }, 1500);
}

// Demo Action Functions
function playDemoVideo() {
    closeModal(document.querySelector('.modal-overlay'));
    // Simulate video player
    const videoModal = document.createElement('div');
    videoModal.className = 'modal-overlay';
    videoModal.innerHTML = `
        <div class="modal-content video-modal">
            <div class="modal-header">
                <h2>Super Demo Video</h2>
                <button class="modal-close" onclick="closeModal(this.closest('.modal-overlay'))">&times;</button>
            </div>
            <div class="modal-body">
                <div class="video-placeholder">
                    <div class="video-icon">🎥</div>
                    <h3>Demo Video</h3>
                    <p>Watch how Super transforms your Notion pages into beautiful websites in just 5 minutes.</p>
                    <button onclick="alert('Demo video would play here!')" class="play-btn">▶ Play Video</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(videoModal);
}

function viewLiveExamples() {
    closeModal(document.querySelector('.modal-overlay'));
    // Open examples in new tab
    window.open('https://super.so/showcase', '_blank');
}

function scheduleCall() {
    closeModal(document.querySelector('.modal-overlay'));
    // Simulate calendar booking
    const calendarModal = document.createElement('div');
    calendarModal.className = 'modal-overlay';
    calendarModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Schedule a Demo Call</h2>
                <button class="modal-close" onclick="closeModal(this.closest('.modal-overlay'))">&times;</button>
            </div>
            <div class="modal-body">
                <div class="calendar-placeholder">
                    <div class="calendar-icon">📅</div>
                    <h3>Book Your Demo</h3>
                    <p>Choose a time that works best for you. Our team will give you a personalized walkthrough of Super.</p>
                    <form onsubmit="handleCalendarBooking(event)">
                        <div class="form-group">
                            <label>Preferred Date</label>
                            <input type="date" required>
                        </div>
                        <div class="form-group">
                            <label>Preferred Time</label>
                            <select required>
                                <option value="">Select a time</option>
                                <option value="9:00">9:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="2:00">2:00 PM</option>
                                <option value="3:00">3:00 PM</option>
                                <option value="4:00">4:00 PM</option>
                            </select>
                        </div>
                        <button type="submit" class="form-submit-btn">Book Demo Call</button>
                    </form>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(calendarModal);
}

function handleCalendarBooking(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const date = formData.get('date');
    const time = formData.get('time');
    
    alert(`Demo call booked for ${date} at ${time}! We'll send you a calendar invite shortly.`);
    closeModal(document.querySelector('.modal-overlay'));
}

// Chatbot Functionality
function initChatbot() {
    const chatWidget = document.querySelector('.chat-widget');
    let chatOpen = false;
    
    chatWidget.addEventListener('click', function() {
        if (!chatOpen) {
            openChat();
        } else {
            closeChat();
        }
        chatOpen = !chatOpen;
    });
}

function openChat() {
    const chatWindow = document.createElement('div');
    chatWindow.className = 'chat-window';
    chatWindow.innerHTML = `
        <div class="chat-header">
            <h3>💬 Super Support</h3>
            <button class="chat-close">&times;</button>
        </div>
        <div class="chat-messages" id="chatMessages">
            <div class="chat-message bot-message">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>Hi! I'm here to help you get started with Super. What would you like to know?</p>
                </div>
            </div>
        </div>
        <div class="chat-input-area">
            <input type="text" placeholder="Type your message..." id="chatInput">
            <button onclick="sendMessage()" id="sendBtn">Send</button>
        </div>
    `;
    
    document.body.appendChild(chatWindow);
    
    // Close chat functionality
    const closeBtn = chatWindow.querySelector('.chat-close');
    closeBtn.addEventListener('click', closeChat);
    
    // Enter key to send message
    const chatInput = chatWindow.querySelector('#chatInput');
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    chatInput.focus();
}

function closeChat() {
    const chatWindow = document.querySelector('.chat-window');
    if (chatWindow) {
        chatWindow.remove();
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "Thanks for your question! Super makes it easy to create beautiful websites from your Notion pages.",
                "You can get started for free! Just click the 'Get Started Free' button and we'll guide you through the process.",
                "Super offers lightning-fast performance, custom designs, and built-in SEO optimization.",
                "Would you like me to connect you with our sales team? They can help you choose the right plan.",
                "Check out our showcase to see amazing websites built with Super!"
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'bot');
        }, 1000);
    }
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    
    const avatar = sender === 'user' ? '👤' : '🤖';
    const avatarNode = document.createElement('div');
    avatarNode.className = 'message-avatar';
    avatarNode.textContent = avatar;
    const content = document.createElement('div');
    content.className = 'message-content';
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    content.appendChild(paragraph);
    messageDiv.appendChild(avatarNode);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Billing Toggle Functionality
function initBillingToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const monthlyPrices = document.querySelectorAll('.monthly-price');
    const yearlyPrices = document.querySelectorAll('.yearly-price');
    const monthlyPeriods = document.querySelectorAll('.monthly-period');
    const yearlyPeriods = document.querySelectorAll('.yearly-period');
    const yearlySavings = document.querySelectorAll('.yearly-savings');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const billingType = this.dataset.billing;
            
            // Update active state
            toggleButtons.forEach(button => button.classList.remove('active'));
            this.classList.add('active');
            
            // Toggle pricing display
            if (billingType === 'monthly') {
                monthlyPrices.forEach(price => price.style.display = 'inline');
                yearlyPrices.forEach(price => price.style.display = 'none');
                monthlyPeriods.forEach(period => period.style.display = 'inline');
                yearlyPeriods.forEach(period => period.style.display = 'none');
                yearlySavings.forEach(savings => savings.style.display = 'none');
                
                // Update comparison table pricing
                updateComparisonTablePricing('monthly');
            } else {
                monthlyPrices.forEach(price => price.style.display = 'none');
                yearlyPrices.forEach(price => price.style.display = 'inline');
                monthlyPeriods.forEach(period => period.style.display = 'none');
                yearlyPeriods.forEach(period => period.style.display = 'inline');
                yearlySavings.forEach(savings => savings.style.display = 'block');
                
                // Update comparison table pricing
                updateComparisonTablePricing('yearly');
            }
            
            // Add animation effect
            document.querySelectorAll('.pricing-card').forEach(card => {
                card.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 150);
            });
        });
    });
}

// Update comparison table pricing
function updateComparisonTablePricing(billingType) {
    const planPrices = document.querySelectorAll('.plan-price');
    
    planPrices.forEach(priceElement => {
        const planColumn = priceElement.closest('.plan-column');
        const planName = planColumn.textContent.split('\n')[0].trim();
        
        if (planName === 'Personal') {
            priceElement.textContent = billingType === 'monthly' ? '$16/m' : '$12/m';
        } else if (planName === 'Pro') {
            priceElement.textContent = billingType === 'monthly' ? '$28/m' : '$22/m';
        }
    });
}

// Pricing Card Animations
function initPricingCardAnimations() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach((card, index) => {
        // Staggered animation on page load
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * (index + 1));
        
        // Hover effects
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
            }
        });
    });
    
    // Featured card special effects
    const featuredCard = document.querySelector('.pricing-card.featured');
    if (featuredCard) {
        featuredCard.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
        });
        
        featuredCard.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
        });
    }
}


// Pricing Buttons Functionality
function initPricingButtons() {
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('Get Started Free', createSignUpForm());
        });
    });
    
    document.querySelectorAll('.btn-outline').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent;
            
            if (text.includes('Contact founders')) {
                showModal('Contact Our Founders', createContactForm());
            } else {
                showModal('Get Started Free', createSignUpForm());
            }
        });
    });
}

// Demo Functionality
function initDemoFunctionality() {
    document.querySelectorAll('.btn-secondary').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showDemoModal();
        });
    });
}

// Initialize enhanced features
document.addEventListener('DOMContentLoaded', function() {
    initInteractiveButtons();
    initChatbot();
});
