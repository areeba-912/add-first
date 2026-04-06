// main.js
async function loadComponent(component, elementId) {
    try {
        const response = await fetch(component);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;

        // AGAR header load hua hai, toh dropdown ka event listener yahan lagayein
        if (elementId === 'header-container') {
            setupDropdown();
        }
    } catch (error) {
        console.error(`Error loading ${component}:`, error);
    }
}

// Dropdown function jo component load hone ke BAAD chalega
function setupDropdown() {
    const trigger = document.getElementById('allCatTrigger');
    const menu = document.getElementById('megaMenu');
    const icon = document.getElementById('arrow-icon');

    if (trigger && menu) {
        // Purane event hatane ke liye (taki double click na ho)
        trigger.onclick = null; 

        trigger.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            menu.classList.toggle('active');
            if(icon) icon.classList.toggle('rotate');
        };

        document.onclick = function(e) {
            if (!trigger.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove('active');
                if(icon) icon.classList.remove('rotate');
            }
        };
        console.log("Dropdown initialized successfully!");
    } else {
        console.error("Dropdown elements not found in header!");
    }
}

// Page load hone par components load karein
document.addEventListener('DOMContentLoaded', function() {
    loadComponent('header.html', 'header-container');
    loadComponent('footer.html', 'footer-container');
});