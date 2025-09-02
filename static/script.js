// Global variables


// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    setupEventListeners();
    setupScrollEffects();
    setupAnimationObservers();
    initializeCounters();
    updateDonorsTable();
    updateRequestsTable();
}

// Setup event listeners
function setupEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Form submissions
    const donorForm = document.getElementById('donor-form');
    const requestForm = document.getElementById('request-form');
    
    if (donorForm) {
        donorForm.addEventListener('submit', handleDonorFormSubmit);
    }
    
    if (requestForm) {
        requestForm.addEventListener('submit', handleRequestFormSubmit);
    }
    
    // Close admin panel when clicking outside
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.addEventListener('click', function(e) {
            if (e.target === this) {
                closeAdminPanel();
            }
        });
    }
    
    // Add pulse animation to donate buttons
    const donateButtons = document.querySelectorAll('.btn-primary');
    donateButtons.forEach(btn => {
        if (btn.textContent.includes('Donate')) {
            btn.classList.add('pulse');
        }
    });
}

// Header scroll effect
function handleHeaderScroll() {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}

// Smooth scroll function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// Show donation form
function showDonationForm() {
    scrollToSection('donation-form');
}

// Tab switching
function switchTab(tab) {
    const donorForm = document.getElementById('donor-form');
    const requestForm = document.getElementById('request-form');
    const tabs = document.querySelectorAll('.tab-button');
    
    if (!donorForm || !requestForm || !tabs.length) return;
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'donor') {
        donorForm.style.display = 'block';
        requestForm.style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        donorForm.style.display = 'none';
        requestForm.style.display = 'block';
        tabs[1].classList.add('active');
    }
}

// Handle donor form submission
function handleDonorFormSubmit(e) {
    e.preventDefault();
    
    try {
        const formData = {
            firstName: document.getElementById('firstName')?.value || '',
            lastName: document.getElementById('lastName')?.value || '',
            email: document.getElementById('email')?.value || '',
            phone: document.getElementById('phone')?.value || '',
            bloodType: document.getElementById('bloodType')?.value || '',
            age: document.getElementById('age')?.value || '',
            location: document.getElementById('location')?.value || '',
            medical: document.getElementById('medical')?.value || ''
        };
        
        // Validate required fields
        if (!formData.firstName || !formData.lastName || !formData.email || 
            !formData.phone || !formData.bloodType || !formData.age || !formData.location) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Add to donors array
        donors.push({
            name: `${formData.firstName} ${formData.lastName}`,
            bloodType: formData.bloodType,
            location: formData.location,
            contact: formData.phone,
            status: "Available"
        });
        
        showNotification('Thank you for registering as a donor! We will contact you soon with appointment details.', 'success');
        e.target.reset();
        updateDonorsTable();
        
    } catch (error) {
        console.error('Error submitting donor form:', error);
        showNotification('An error occurred. Please try again.', 'error');
    }
}

// Handle request form submission
function handleRequestFormSubmit(e) {
    e.preventDefault();
    
    try {
        const requestData = {
            patientName: document.getElementById('patientName')?.value || '',
            contactPerson: document.getElementById('contactPerson')?.value || '',
            reqBloodType: document.getElementById('reqBloodType')?.value || '',
            unitsNeeded: document.getElementById('unitsNeeded')?.value || '',
            hospital: document.getElementById('hospital')?.value || '',
            urgency: document.getElementById('urgency')?.value || '',
            contactPhone: document.getElementById('contactPhone')?.value || '',
            additionalInfo: document.getElementById('additionalInfo')?.value || ''
        };
        
        // Validate required fields
        if (!requestData.patientName || !requestData.contactPerson || !requestData.reqBloodType || 
            !requestData.unitsNeeded || !requestData.hospital || !requestData.urgency || !requestData.contactPhone) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Add to requests array
        bloodRequests.push({
            patient: requestData.patientName,
            bloodType: requestData.reqBloodType,
            units: requestData.unitsNeeded,
            hospital: requestData.hospital,
            urgency: requestData.urgency,
            contact: requestData.contactPhone
        });
        
        showNotification('Blood request submitted successfully! We will match you with available donors immediately.', 'success');
        e.target.reset();
        updateRequestsTable();
        
    } catch (error) {
        console.error('Error submitting request form:', error);
        showNotification('An error occurred. Please try again.', 'error');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: inherit; font-size: 1.2rem; cursor: pointer; margin-left: 1rem;">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        z-index: 3000;
        display: flex;
        align-items: center;
        max-width: 400px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideInRight 0.3s ease-out;
        background: ${type === 'success' ? '#059669' : type === 'error' ? '#dc2626' : '#3b82f6'};
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Admin panel functions
function showAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'flex';
        updateDonorsTable();
        updateRequestsTable();
    }
}

function closeAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'none';
    }
}

function showAdminSection(section) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(s => s.style.display = 'none');
    
    const targetSection = document.getElementById(`admin-${section}`);
    if (targetSection) {
        targetSection.style.display = 'block';
    }
    
    // Update active button
    const buttons = document.querySelectorAll('.admin-body button');
    buttons.forEach(b => b.className = 'btn btn-secondary');
    
    if (event && event.target) {
        event.target.className = 'btn btn-primary';
    }
}

function updateDonorsTable() {
    const tbody = document.getElementById('donorsList');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    donors.forEach(donor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${donor.name}</td>
            <td><strong style="color: #dc2626;">${donor.bloodType}</strong></td>
            <td>${donor.location}</td>
            <td>${donor.contact}</td>
            <td><span style="color: ${donor.status === 'Available' ? '#059669' : '#f59e0b'};">${donor.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function updateRequestsTable() {
    const tbody = document.getElementById('requestsList');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    bloodRequests.forEach(request => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${request.patient}</td>
            <td><strong style="color: #dc2626;">${request.bloodType}</strong></td>
            <td>${request.units}</td>
            <td>${request.hospital}</td>
            <td><span style="color: ${request.urgency === 'Critical' ? '#dc2626' : request.urgency === 'Urgent' ? '#f59e0b' : '#059669'};">${request.urgency}</span></td>
            <td>${request.contact}</td>
        `;
        tbody.appendChild(row);
    });
}

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('[id^="lives-"], [id^="donated-"], [id^="active-"], [id^="locations"]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/,/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 20);
    });
}

// Initialize counters
function initializeCounters() {
    // Set initial values for counters
    const counters = [
        { id: 'donated-units', value: 5247 },
        { id: 'lives-saved', value: 15741 },
        { id: 'active-donors', value: 2893 },
        { id: 'locations', value: 47 }
    ];
    
    counters.forEach(counter => {
        const element = document.getElementById(counter.id);
        if (element) {
            element.textContent = counter.value.toLocaleString();
        }
    });
}

// Setup animation observers
function setupAnimationObservers() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('stats')) {
                    animateCounters();
                }
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const elementsToObserve = document.querySelectorAll('.feature-card, .stats, .form-container');
    elementsToObserve.forEach(el => observer.observe(el));
}

// Setup scroll effects
function setupScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
    });
}

// Search functionality for admin tables
function searchDonors() {
    const input = document.getElementById('donorSearch');
    const table = document.getElementById('donorsTable');
    
    if (!input || !table) return;
    
    const filter = input.value.toLowerCase();
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName('td');
        let found = false;
        
        for (let j = 0; j < cells.length; j++) {
            if (cells[j].textContent.toLowerCase().includes(filter)) {
                found = true;
                break;
            }
        }
        
        rows[i].style.display = found ? '' : 'none';
    }
}

function searchRequests() {
    const input = document.getElementById('requestSearch');
    const table = document.getElementById('requestsTable');
    
    if (!input || !table) return;
    
    const filter = input.value.toLowerCase();
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName('td');
        let found = false;
        
        for (let j = 0; j < cells.length; j++) {
            if (cells[j].textContent.toLowerCase().includes(filter)) {
                found = true;
                break;
            }
        }
        
        rows[i].style.display = found ? '' : 'none';
    }
}

// Export data functionality
function exportDonorsData() {
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Name,Blood Type,Location,Contact,Status\n"
        + donors.map(donor => `${donor.name},${donor.bloodType},${donor.location},${donor.contact},${donor.status}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "donors_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportRequestsData() {
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Patient,Blood Type,Units,Hospital,Urgency,Contact\n"
        + bloodRequests.map(req => `${req.patient},${req.bloodType},${req.units},${req.hospital},${req.urgency},${req.contact}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "requests_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Blood type compatibility checker
function getCompatibleBloodTypes(bloodType) {
    const compatibility = {
        'A+': ['A+', 'A-', 'O+', 'O-'],
        'A-': ['A-', 'O-'],
        'B+': ['B+', 'B-', 'O+', 'O-'],
        'B-': ['B-', 'O-'],
        'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        'AB-': ['A-', 'B-', 'AB-', 'O-'],
        'O+': ['O+', 'O-'],
        'O-': ['O-']
    };
    
    return compatibility[bloodType] || [];
}

// Find matching donors for a blood request
function findMatchingDonors(requiredBloodType, location = '') {
    const compatibleTypes = getCompatibleBloodTypes(requiredBloodType);
    
    return donors.filter(donor => {
        const bloodTypeMatch = compatibleTypes.includes(donor.bloodType);
        const locationMatch = location === '' || donor.location.toLowerCase().includes(location.toLowerCase());
        const available = donor.status === 'Available';
        
        return bloodTypeMatch && locationMatch && available;
    });
}

// Notification system for urgent requests
function checkUrgentRequests() {
    const urgentRequests = bloodRequests.filter(req => req.urgency === 'Critical');
    
    urgentRequests.forEach(request => {
        const matchingDonors = findMatchingDonors(request.bloodType);
        
        if (matchingDonors.length < 3) {
            showNotification(`URGENT: Low donor availability for ${request.bloodType} blood type needed by ${request.patient}`, 'error');
        }
    });
}

// Auto-save form data to localStorage
function autoSaveFormData() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                const formId = form.id;
                const inputId = input.id;
                const value = input.value;
                
                localStorage.setItem(`${formId}_${inputId}`, value);
            });
        });
    });
}

// Restore form data from localStorage
function restoreFormData() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            const formId = form.id;
            const inputId = input.id;
            const savedValue = localStorage.getItem(`${formId}_${inputId}`);
            
            if (savedValue) {
                input.value = savedValue;
            }
        });
    });
}

// Clear form data from localStorage after successful submission
function clearFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        localStorage.removeItem(`${formId}_${input.id}`);
    });
}

// Theme toggle functionality
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

// Accessibility improvements
function setupAccessibility() {
    // Add keyboard navigation for custom elements
    const customButtons = document.querySelectorAll('[role="button"]');
    
    customButtons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
        
        if (!button.hasAttribute('tabindex')) {
            button.setAttribute('tabindex', '0');
        }
    });
}

// Error handling and logging
function logError(error, context = '') {
    console.error(`Error in ${context}:`, error);
    
    // In a real application, you might want to send this to a logging service
    if (typeof window.gtag !== 'undefined') {
        window.gtag('event', 'exception', {
            'description': error.message,
            'fatal': false
        });
    }
}

// Performance monitoring
function measurePerformance() {
    if (typeof performance !== 'undefined' && performance.timing) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
    }
}

// Initialize all functionality when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeWebsite();
        initializeTheme();
        autoSaveFormData();
        restoreFormData();
        setupAccessibility();
        measurePerformance();
        
        // Check for urgent requests every 30 seconds
        setInterval(checkUrgentRequests, 30000);
        
    } catch (error) {
        logError(error, 'initialization');
    }
});

// Handle offline/online status
window.addEventListener('online', function() {
    showNotification('Connection restored', 'success');
});

window.addEventListener('offline', function() {
    showNotification('Connection lost - some features may not work', 'error');
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}
// Inside donor form submit
fetch("/donate", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData)
})
.then(res => res.json())
.then(data => {
  showNotification(data.message, "success");
});
