// Universal Toast Notification System for EFEFLIX
// Usage: showToast('Message text', 'success' | 'error' | 'info')

function showToast(message, type = 'success') {
    // Remove any existing toasts first
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Replace any "Google" mentions with "EFEFLIX"
    message = message.replace(/Google/gi, 'EFEFLIX');

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function getToastIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'info': return 'fa-info-circle';
        default: return 'fa-check-circle';
    }
}

// Export for use in other scripts
if (typeof window !== 'undefined') {
    window.showToast = showToast;
}
