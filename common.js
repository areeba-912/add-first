// common.js
function loadModal() {
    // Check if modal already exists
    if (!document.getElementById('authModal')) {
        const modalHTML = `
        <div class="modal fade" id="authModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content shadow-lg">
                    <!-- Modal content here -->
                </div>
            </div>
        </div>`;
        
        // Append modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}

// Load modal when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadModal();
    
    // Add click event to auth icon
    const authIcon = document.querySelector('.fa-circle-user')?.closest('.icon-btn');
    if (authIcon) {
        authIcon.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = new bootstrap.Modal(document.getElementById('authModal'));
            modal.show();
        });
    }
});

// Toggle between login/signup
function toggleAuth(showSignup) {
    document.getElementById('login-form').classList.toggle('hidden', showSignup);
    document.getElementById('signup-form').classList.toggle('hidden', !showSignup);
}


