// EFEFLIX Authentication JavaScript

// Show/Hide Forms
function showRegister() {
    document.getElementById('loginBox').style.display = 'none';
    document.getElementById('registerBox').style.display = 'block';
}

function showLogin() {
    document.getElementById('registerBox').style.display = 'none';
    document.getElementById('loginBox').style.display = 'block';
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Create session
        const sessionDuration = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000; // 30 days or 7 days
        const session = {
            userId: user.id,
            email: user.email,
            name: user.name,
            currentProfileId: null,
            loginTime: Date.now(),
            expiryTime: Date.now() + sessionDuration,
            rememberMe: rememberMe
        };
        
        localStorage.setItem('efeflix_session', JSON.stringify(session));
        
        // Show success message
        showToast('Giriş başarılı! Yönlendiriliyorsunuz...', 'success');
        
        // Redirect to profile selection
        setTimeout(() => {
            window.location.href = 'profile-select.html';
        }, 1000);
    } else {
        // Show error toast
        showToast('Hatalı bilgiler!', 'error');
    }
}

// Handle Registration
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    
    // Validation
    if (password !== passwordConfirm) {
        showToast('Şifreler eşleşmiyor!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Şifre en az 6 karakter olmalıdır!', 'error');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        showToast('Bu e-posta adresi zaten kullanılıyor!', 'error');
        return;
    }
    
    // Create new user with default profile
    const userId = `user_${Date.now()}`;
    const defaultProfileId = `profile_${Date.now()}`;
    
    const newUser = {
        id: userId,
        name: name,
        email: email,
        password: password, // In production, this should be hashed
        createdAt: Date.now(),
        profiles: [
            {
                id: defaultProfileId,
                name: name.split(' ')[0], // Use first name
                avatar: 'https://www.genspark.ai/api/files/s/4WLZQcig', // Default red avatar
                isKids: false,
                myList: [],
                likedContent: [],
                watchHistory: []
            }
        ]
    };
    
    users.push(newUser);
    localStorage.setItem('efeflix_users', JSON.stringify(users));
    
    // Create session
    const session = {
        userId: userId,
        email: email,
        name: name,
        currentProfileId: defaultProfileId,
        loginTime: Date.now(),
        expiryTime: Date.now() + (7 * 24 * 60 * 60 * 1000), // 7 days
        rememberMe: false
    };
    
    localStorage.setItem('efeflix_session', JSON.stringify(session));
    
    // Show success message
    showToast('Kayıt başarılı! Yönlendiriliyorsunuz...', 'success');
    
    // Redirect to profile selection
    setTimeout(() => {
        window.location.href = 'profile-select.html';
    }, 1000);
}

// Check if already logged in
window.addEventListener('DOMContentLoaded', function() {
    const session = localStorage.getItem('efeflix_session');
    if (session) {
        const sessionData = JSON.parse(session);
        
        // Check if session is still valid
        if (Date.now() < sessionData.expiryTime) {
            // Redirect to profile selection or main page
            if (sessionData.currentProfileId) {
                window.location.href = 'index.html';
            } else {
                window.location.href = 'profile-select.html';
            }
        } else {
            // Session expired, clear it
            localStorage.removeItem('efeflix_session');
            sessionStorage.clear();
        }
    }
});
