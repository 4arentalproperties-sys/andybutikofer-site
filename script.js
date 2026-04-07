// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Active nav highlighting on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function highlightNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
            navItems.forEach(item => {
                item.style.color = '';
                if (item.getAttribute('href') === '#' + id) {
                    item.style.color = '#f0f0f0';
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav);

// Lend form submission handling
const lendForm = document.getElementById('lendForm');

lendForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! We\'ll review your info and reach out when we have a deal that fits.');
    lendForm.reset();
});

// Deal form submission handling (placeholder - replace with actual endpoint)
const dealForm = document.getElementById('dealForm');

dealForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(dealForm);
    const data = Object.fromEntries(formData);

    // Check if form action is still placeholder
    if (dealForm.action.includes('YOUR_FORM_ID')) {
        alert('Deal submitted! (Form endpoint not yet configured. Set up Formspree or connect to your backend.)');
        dealForm.reset();
        return;
    }

    // Actual submission
    fetch(dealForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    })
    .then(response => {
        if (response.ok) {
            alert('Deal submitted! I\'ll review it and get back to you.');
            dealForm.reset();
        } else {
            alert('Something went wrong. Email me directly at 4arentalproperties@gmail.com');
        }
    })
    .catch(() => {
        alert('Something went wrong. Email me directly at 4arentalproperties@gmail.com');
    });
});
