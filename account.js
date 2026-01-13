// EFEFLIX Account Page JavaScript

let currentUser = null;

window.addEventListener('DOMContentLoaded', function() {
    const session = checkSession();
    if (!session) return;
    
    loadCurrentUser(session);
    loadAccountInfo();
    loadProfiles();
    loadSettings();
});

function checkSession() {
    const session = localStorage.getItem('efeflix_session');
    if (!session) {
        window.location.href = 'auth.html';
        return null;
    }
    
    const sessionData = JSON.parse(session);
    if (Date.now() > sessionData.expiryTime) {
        localStorage.removeItem('efeflix_session');
        sessionStorage.clear();
        window.location.href = 'auth.html';
        return null;
    }
    
    return sessionData;
}

function loadCurrentUser(session) {
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    currentUser = users.find(u => u.id === session.userId);
    
    if (!currentUser) {
        window.location.href = 'auth.html';
    }
}

function loadAccountInfo() {
    document.getElementById('userEmail').textContent = currentUser.email;
}

function loadProfiles() {
    const profilesList = document.getElementById('accountProfilesList');
    profilesList.innerHTML = '';
    
    if (currentUser && currentUser.profiles) {
        currentUser.profiles.forEach(profile => {
            const profileItem = document.createElement('div');
            profileItem.className = 'profile-item';
            profileItem.innerHTML = `
                <img src="${profile.avatar}" alt="${profile.name}">
                <span>${profile.name}</span>
            `;
            profilesList.appendChild(profileItem);
        });
    }
}

function loadSettings() {
    // Initialize settings from localStorage or defaults
    const settings = currentUser.settings || {
        parentalControls: {
            ageRestriction: '18+',
            pinCode: '',
            autoPlay: true
        },
        notifications: {
            email: true,
            push: false,
            newContent: true,
            sms: false
        }
    };
    
    // Load parental controls
    document.getElementById('ageRestriction').value = settings.parentalControls.ageRestriction;
    document.getElementById('pinCode').value = settings.parentalControls.pinCode;
    document.getElementById('autoPlay').checked = settings.parentalControls.autoPlay;
    
    // Load notification settings
    document.getElementById('emailNotifications').checked = settings.notifications.email;
    document.getElementById('pushNotifications').checked = settings.notifications.push;
    document.getElementById('newContentAlerts').checked = settings.notifications.newContent;
    document.getElementById('smsNotifications').checked = settings.notifications.sms;
    
    // Save to user object if not exists
    if (!currentUser.settings) {
        currentUser.settings = settings;
        saveUserData();
    }
}

function saveParentalControls() {
    if (!currentUser.settings) {
        currentUser.settings = {
            parentalControls: {},
            notifications: {}
        };
    }
    
    currentUser.settings.parentalControls.ageRestriction = document.getElementById('ageRestriction').value;
    currentUser.settings.parentalControls.autoPlay = document.getElementById('autoPlay').checked;
    
    saveUserData();
    showToast('Ayarlar kaydedildi!', 'success');
}

function savePinCode() {
    const pinCode = document.getElementById('pinCode').value;
    
    if (!pinCode) {
        showToast('Lütfen bir PIN kodu girin!', 'error');
        return;
    }
    
    if (pinCode.length !== 4 || !/^\d{4}$/.test(pinCode)) {
        showToast('PIN kodu 4 haneli olmalıdır!', 'error');
        return;
    }
    
    if (!currentUser.settings) {
        currentUser.settings = {
            parentalControls: {},
            notifications: {}
        };
    }
    
    currentUser.settings.parentalControls.pinCode = pinCode;
    
    saveUserData();
    showToast('PIN kodu başarıyla belirlendi!', 'success');
}

function saveNotificationSettings() {
    if (!currentUser.settings) {
        currentUser.settings = {
            parentalControls: {},
            notifications: {}
        };
    }
    
    currentUser.settings.notifications.email = document.getElementById('emailNotifications').checked;
    currentUser.settings.notifications.push = document.getElementById('pushNotifications').checked;
    currentUser.settings.notifications.newContent = document.getElementById('newContentAlerts').checked;
    currentUser.settings.notifications.sms = document.getElementById('smsNotifications').checked;
    
    saveUserData();
    showToast('Bildirim ayarları güncellendi!', 'success');
}

function saveUserData() {
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('efeflix_users', JSON.stringify(users));
    }
}

function changeEmail() {
    const newEmail = prompt('Yeni e-posta adresinizi girin:');
    
    if (!newEmail) return;
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
        showToast('Geçersiz e-posta adresi!', 'error');
        return;
    }
    
    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    if (users.find(u => u.email === newEmail && u.id !== currentUser.id)) {
        showToast('Bu e-posta adresi zaten kullanılıyor!', 'error');
        return;
    }
    
    currentUser.email = newEmail;
    
    // Update session
    const session = JSON.parse(localStorage.getItem('efeflix_session'));
    session.email = newEmail;
    localStorage.setItem('efeflix_session', JSON.stringify(session));
    
    saveUserData();
    loadAccountInfo();
    showToast('E-posta adresi güncellendi!', 'success');
}

function changePassword() {
    const currentPassword = prompt('Mevcut şifrenizi girin:');
    
    if (!currentPassword) return;
    
    if (currentPassword !== currentUser.password) {
        showToast('Mevcut şifre yanlış!', 'error');
        return;
    }
    
    const newPassword = prompt('Yeni şifrenizi girin (en az 6 karakter):');
    
    if (!newPassword) return;
    
    if (newPassword.length < 6) {
        showToast('Şifre en az 6 karakter olmalıdır!', 'error');
        return;
    }
    
    const confirmPassword = prompt('Yeni şifrenizi tekrar girin:');
    
    if (newPassword !== confirmPassword) {
        showToast('Şifreler eşleşmiyor!', 'error');
        return;
    }
    
    currentUser.password = newPassword;
    
    saveUserData();
    showToast('Şifre başarıyla değiştirildi!', 'success');
}

function handleSignOut() {
    if (confirm('EFEFLIX oturumunu kapatmak istediğinizden emin misiniz?')) {
        // Clear all localStorage
        localStorage.clear();
        
        // Clear all sessionStorage
        sessionStorage.clear();
        
        // Clear all cookies
        document.cookie.split(";").forEach(function(c) { 
            document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
        });
        
        showToast('Çıkış yapılıyor...', 'info');
        
        setTimeout(() => {
            window.location.href = 'auth.html';
        }, 1000);
    }
}
