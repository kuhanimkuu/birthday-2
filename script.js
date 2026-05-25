const surpriseButton = document.querySelector('.primary-btn');
const musicButton = document.querySelector('.secondary-btn');
const overlay = document.createElement('div');
const birthdaySong = document.getElementById('birthday-song');
birthdaySong.loop = true;
birthdaySong.volume = 0.7;
function playMusic() {
  if (birthdaySong.paused) {
    birthdaySong.play();
    musicButton.textContent = "Pause Music 🎵";
  }
}
function toggleMusic() {
  if (birthdaySong.paused) {
    playMusic();
  } else {
    birthdaySong.pause();
    musicButton.textContent = "Play Music 🎵";
  }
}
overlay.classList.add('cinematic-overlay');
overlay.innerHTML = `
  <div class="cinematic-content">
    <div class="envelope">
      <div class="envelope-flap"></div>

      <div class="letter">
        <span>FOR BUNNY ✨</span>

        <h2>Happy Birthday.</h2>

        <p>
          Bunny,

          Some people enter your life softly and somehow
          change the entire atmosphere around you.

          Thank you for the laughter, the comfort, the chaos,
          the random conversations, the affection,
          and every little memory that slowly became home.

          You are genuinely one of the most beautiful parts of my life,
          and I hope this birthday feels even half as special
          as you make other people feel.

          I love you so much, and I can't wait to create more memories together.
        </p>

        <p>Happy Birthday, Bunny ❤️</p>

        <button class="continue-btn">Continue</button>
      </div>
    </div>
  </div>
`;
document.body.appendChild(overlay);
surpriseButton.addEventListener('click', () => {
  overlay.classList.add('active');
  playMusic();
});
musicButton.addEventListener('click', toggleMusic);
const continueBtn = overlay.querySelector('.continue-btn');
continueBtn.addEventListener('click', () => {
  overlay.classList.remove('active');

  window.scrollTo({
    top: document.querySelector('#gallery').offsetTop,
    behavior: 'smooth'
  });
});