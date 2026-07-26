// main.js — students will add JavaScript here as features are built

(function () {
    var trigger = document.getElementById('how-it-works-trigger');
    var overlay = document.getElementById('how-it-works-overlay');
    var closeBtn = document.getElementById('how-it-works-close');
    var video = document.getElementById('how-it-works-video');
    var videoSrc = 'https://www.youtube.com/embed/M7lc1UVf-VE?autoplay=1';

    if (!trigger || !overlay || !closeBtn || !video) return;

    function openModal() {
        video.src = videoSrc;
        overlay.hidden = false;
    }

    function closeModal() {
        overlay.hidden = true;
        video.src = '';
    }

    trigger.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal();
    });
})();
