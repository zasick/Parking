const profiles = [
  {
    id: 'zach',
    name: 'Zach',
    role: 'Website Developer',
    bio: '12th grader at UAHS with around 5 years of experience (non-work) in IT. Taken 1.5 years worth of courses through UC-IT program and have done research on my own.'
  },
  {
    id: 'eddie',
    name: 'Eddie',
    role: 'Researcher',
    bio: '12th grader at Grandview High School taking computer science courses through the UC-IT program.'
  },
  {
    id: 'elias',
    name: 'Elias',
    role: 'Prototype Developer',
    bio: '11th grader at Grandview Heights High School. My experiences with coding include some Java and HTML. I am currently taking programming and information technology classes. Some of my interests include app building and cybersecurity.'
  }
];

const profileGrid = document.getElementById('profileGrid');
const teamPhotoStatus = document.getElementById('teamPhotoStatus');
const teamPhotoStorageKey = 'parkway-team-photos-v1';
const validTeamPhoto = /^data:image\/(?:webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/;
let teamPhotos = {};

function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

try {
  const savedPhotos = localStorage.getItem(teamPhotoStorageKey);
  if (savedPhotos !== null) {
    const parsedPhotos = JSON.parse(savedPhotos);
    if (!parsedPhotos || Array.isArray(parsedPhotos) || typeof parsedPhotos !== 'object' ||
      Object.entries(parsedPhotos).some(([id, photo]) =>
        !profiles.some(profile => profile.id === id) || typeof photo !== 'string' || !validTeamPhoto.test(photo)
      )) {
      throw new Error('Saved team photos have an invalid format.');
    }
    teamPhotos = parsedPhotos;
  }
} catch (error) {
  teamPhotoStatus.textContent = 'Saved team photos could not be loaded.';
  console.error('Unable to load saved team photos.', error);
}

function createProfilePhoto(profile) {
  const avatar = document.createElement('div');
  avatar.className = 'profile-avatar';
  avatar.style.setProperty('--avatar-color', '#5f8552');

  const savedPhoto = teamPhotos[profile.id];
  if (savedPhoto) {
    const image = document.createElement('img');
    image.src = savedPhoto;
    image.alt = `Photo of ${profile.name}`;
    avatar.append(image);
  } else {
    avatar.textContent = initials(profile.name);
  }
  return avatar;
}

function renderProfiles() {
  const cards = profiles.map(profile => {
    const card = document.createElement('article');
    card.className = 'profile-card';

    const details = document.createElement('div');
    const role = document.createElement('p');
    role.className = 'profile-role';
    role.textContent = profile.role;
    const name = document.createElement('h3');
    name.textContent = profile.name;
    const bio = document.createElement('p');
    bio.className = 'profile-bio';
    bio.textContent = profile.bio;
    details.append(role, name, bio);

    card.append(createProfilePhoto(profile), details);
    return card;
  });
  profileGrid.replaceChildren(...cards);
}

renderProfiles();

let textureFrame = null;
let textureTarget = null;
let textureX = 0;
let textureY = 0;
document.addEventListener('pointermove', event => {
  const target = event.target.closest('.topbar, .search-panel, .about-hero');
  if (!target) return;
  textureTarget = target;
  const bounds = target.getBoundingClientRect();
  textureX = ((event.clientX - bounds.left) / bounds.width) * 100;
  textureY = ((event.clientY - bounds.top) / bounds.height) * 100;
  if (textureFrame) return;
  textureFrame = requestAnimationFrame(() => {
    textureTarget.style.setProperty('--pointer-x', `${textureX}%`);
    textureTarget.style.setProperty('--pointer-y', `${textureY}%`);
    textureFrame = null;
  });
});
