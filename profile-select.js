// EFEFLIX Profile Selection JavaScript

// 6 Available Avatars Only
const AVAILABLE_AVATARS = [
    'https://www.genspark.ai/api/files/s/4WLZQcig', // Red
    'https://www.genspark.ai/api/files/s/KbaoxCCV', // Purple
    'https://www.genspark.ai/api/files/s/mhOVML0J', // Pink
    'https://www.genspark.ai/api/files/s/MX2pXNzP', // Blue
    'https://www.genspark.ai/api/files/s/Xy7M2kBy', // Yellow
    'https://www.genspark.ai/api/files/s/krx6GwbC'  // Teal
];

let manageMode = false;
let currentUser = null;

// Check session and load profiles
window.addEventListener('DOMContentLoaded', function() {
    const session = checkSession();
    if (!session) return;
    
    loadCurrentUser(session);
    loadProfiles();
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

function loadProfiles() {
    const profilesGrid = document.getElementById('profilesGrid');
    profilesGrid.innerHTML = '';
    
    // Load existing profiles
    if (currentUser && currentUser.profiles) {
        currentUser.profiles.forEach(profile => {
            const profileCard = createProfileCard(profile);
            profilesGrid.appendChild(profileCard);
        });
    }
    
    // Add "Add Profile" card if less than 5 profiles
    if (currentUser.profiles.length < 5 && !manageMode) {
        const addCard = createAddProfileCard();
        profilesGrid.appendChild(addCard);
    }
}

function createProfileCard(profile) {
    const card = document.createElement('div');
    card.className = 'profile-card';
    
    if (manageMode) {
        card.innerHTML = `
            <div class="profile-avatar-container">
                <img src="${profile.avatar}" alt="${profile.name}" class="profile-avatar">
                <div class="profile-edit-icon">
                    <i class="fas fa-pencil-alt"></i>
                </div>
            </div>
            <div class="profile-name">${profile.name}</div>
        `;
        card.onclick = () => editProfile(profile);
    } else {
        card.innerHTML = `
            <img src="${profile.avatar}" alt="${profile.name}" class="profile-avatar">
            <div class="profile-name">${profile.name}</div>
        `;
        card.onclick = () => selectProfile(profile);
    }
    
    return card;
}

function createAddProfileCard() {
    const card = document.createElement('div');
    card.className = 'add-profile';
    card.innerHTML = `
        <i class="fas fa-plus-circle"></i>
        <span>Profil Ekle</span>
    `;
    card.onclick = () => openAddProfileModal();
    return card;
}

function selectProfile(profile) {
    // Update session with selected profile
    const session = JSON.parse(localStorage.getItem('efeflix_session'));
    session.currentProfileId = profile.id;
    localStorage.setItem('efeflix_session', JSON.stringify(session));
    
    showToast(`${profile.name} profili seçildi!`, 'success');
    
    // Redirect to main page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

function toggleManageMode() {
    manageMode = !manageMode;
    const manageBtn = document.getElementById('manageBtn');
    
    if (manageMode) {
        manageBtn.textContent = 'Bitti';
        manageBtn.style.borderColor = '#E50914';
        manageBtn.style.color = '#E50914';
    } else {
        manageBtn.textContent = 'Profilleri Yönet';
        manageBtn.style.borderColor = '#808080';
        manageBtn.style.color = '#808080';
    }
    
    loadProfiles();
}

function openAddProfileModal() {
    document.getElementById('modalTitle').textContent = 'Profil Ekle';
    document.getElementById('editProfileId').value = '';
    document.getElementById('profileName').value = '';
    document.getElementById('isKidsProfile').checked = false;
    document.getElementById('deleteBtn').style.display = 'none';
    
    // Reset avatar selection to first avatar
    document.getElementById('selectedAvatar').value = AVAILABLE_AVATARS[0];
    document.getElementById('selectedAvatarPreview').src = AVAILABLE_AVATARS[0];
    
    // Highlight first avatar
    const avatarImages = document.querySelectorAll('.avatar-grid img');
    avatarImages.forEach(img => img.classList.remove('active'));
    avatarImages[0].classList.add('active');
    
    document.getElementById('profileModal').classList.add('show');
}

function editProfile(profile) {
    document.getElementById('modalTitle').textContent = 'Profili Düzenle';
    document.getElementById('editProfileId').value = profile.id;
    document.getElementById('profileName').value = profile.name;
    document.getElementById('isKidsProfile').checked = profile.isKids;
    document.getElementById('selectedAvatar').value = profile.avatar;
    document.getElementById('selectedAvatarPreview').src = profile.avatar;
    document.getElementById('deleteBtn').style.display = 'block';
    
    // Highlight selected avatar
    const avatarImages = document.querySelectorAll('.avatar-grid img');
    avatarImages.forEach(img => {
        if (img.src === profile.avatar) {
            img.classList.add('active');
        } else {
            img.classList.remove('active');
        }
    });
    
    document.getElementById('profileModal').classList.add('show');
}

function closeProfileModal() {
    document.getElementById('profileModal').classList.remove('show');
}

function selectAvatar(element) {
    // Remove active class from all avatars
    const avatarImages = document.querySelectorAll('.avatar-grid img');
    avatarImages.forEach(img => img.classList.remove('active'));
    
    // Add active class to selected avatar
    element.classList.add('active');
    
    // Update hidden input and preview
    const avatarUrl = element.src;
    document.getElementById('selectedAvatar').value = avatarUrl;
    document.getElementById('selectedAvatarPreview').src = avatarUrl;
}

function saveProfile(event) {
    event.preventDefault();
    
    const profileId = document.getElementById('editProfileId').value;
    const profileName = document.getElementById('profileName').value.trim();
    const isKids = document.getElementById('isKidsProfile').checked;
    const avatar = document.getElementById('selectedAvatar').value;
    
    if (!profileName) {
        showToast('Lütfen bir isim girin!', 'error');
        return;
    }
    
    if (profileId) {
        // Edit existing profile
        const profile = currentUser.profiles.find(p => p.id === profileId);
        if (profile) {
            profile.name = profileName;
            profile.avatar = avatar;
            profile.isKids = isKids;
            showToast('Profil güncellendi!', 'success');
        }
    } else {
        // Add new profile
        if (currentUser.profiles.length >= 5) {
            showToast('Maksimum 5 profil oluşturabilirsiniz!', 'error');
            return;
        }
        
        const newProfile = {
            id: `profile_${Date.now()}`,
            name: profileName,
            avatar: avatar,
            isKids: isKids,
            myList: [],
            likedContent: [],
            watchHistory: []
        };
        
        currentUser.profiles.push(newProfile);
        showToast('Profil oluşturuldu!', 'success');
    }
    
    // Update localStorage
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('efeflix_users', JSON.stringify(users));
    }
    
    closeProfileModal();
    loadProfiles();
}

function deleteProfile() {
    const profileId = document.getElementById('editProfileId').value;
    
    if (!profileId) return;
    
    if (!confirm('Bu profili silmek istediğinizden emin misiniz?')) {
        return;
    }
    
    // Cannot delete if only one profile remains
    if (currentUser.profiles.length === 1) {
        showToast('En az bir profil bulunmalıdır!', 'error');
        return;
    }
    
    // Remove profile
    currentUser.profiles = currentUser.profiles.filter(p => p.id !== profileId);
    
    // Update localStorage
    const users = JSON.parse(localStorage.getItem('efeflix_users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('efeflix_users', JSON.stringify(users));
    }
    
    // If deleted profile was selected, clear selection
    const session = JSON.parse(localStorage.getItem('efeflix_session'));
    if (session.currentProfileId === profileId) {
        session.currentProfileId = null;
        localStorage.setItem('efeflix_session', JSON.stringify(session));
    }
    
    showToast('Profil silindi!', 'success');
    closeProfileModal();
    loadProfiles();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('profileModal');
    if (event.target === modal) {
        closeProfileModal();
    }
}
