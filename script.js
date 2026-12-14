const audio = document.getElementById('voice-note');
const overlay = document.getElementById('welcome-overlay');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
const statusText = document.getElementById('audio-status');

function bukaSurat() {
    overlay.classList.add('hidden');
    audio.play().then(() => {
        updateIcon(true);
    }).catch(() => {
        updateIcon(false);
        statusText.innerText = "Tap tombol play di samping buat dengerin suara wawa ya.";
    });
}

function toggleAudio() {
    if (audio.paused) {
        audio.play();
        updateIcon(true);
    } else {
        audio.pause();
        updateIcon(false);
    }
}

function updateIcon(isPlaying) {
    if (isPlaying) {
        iconPlay.style.display = 'none';
        iconPause.style.display = 'block';
        statusText.innerText = "Now playing... dengerin sambil baca ya, Bang.";
    } else {
        iconPlay.style.display = 'block';
        iconPause.style.display = 'none';
        statusText.innerText = "Audio paused. Tap play buat lanjut dengerin.";
    }
}

audio.onended = function() {
    updateIcon(false);
    statusText.innerText = "Voice note selesai. Tap play kalau mau dengerin ulang.";
};
