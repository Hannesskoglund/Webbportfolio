const section = document.getElementById('Testimonial');
const track = section.querySelector('.carousel-track');

function setHeight() {
  section.style.height = Math.ceil(track.scrollWidth / window.innerWidth) * 100 + 'vh';
}

window.addEventListener('scroll', function () {
  const box = section.getBoundingClientRect();
  const scrollRoom = section.offsetHeight - window.innerHeight;
  if (box.top <= 0 && box.top > -scrollRoom) {
    const p = Math.abs(box.top) / scrollRoom;
    const maxMove = track.scrollWidth - window.innerWidth;
    track.style.transform = 'translateX(-' + (p * maxMove) + 'px)';
  }
});

window.addEventListener('resize', setHeight);
setHeight();
