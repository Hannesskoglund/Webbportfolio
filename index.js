const section = document.getElementById('Testimonial');
const track = section.querySelector('.carousel-track');

function setHeight() {
  section.style.height = Math.ceil(track.scrollWidth / window.innerWidth) * 100 + 'vh';
}

function getMaxMove() {
  const cards = track.querySelectorAll('.carousel-card');
  if (cards.length === 0) return 0;
  const firstCardLeft = cards[0].offsetLeft;
  const lastCardRight = cards[cards.length - 1].offsetLeft + cards[cards.length - 1].offsetWidth;
  return Math.max(0, lastCardRight - (window.innerWidth - firstCardLeft));
}

window.addEventListener('scroll', function () {
  const box = section.getBoundingClientRect();
  const scrollRoom = section.offsetHeight - window.innerHeight;
  if (box.top <= 0 && box.top > -scrollRoom) {
    const p = Math.abs(box.top) / scrollRoom;
    track.style.transform = 'translateX(-' + (p * getMaxMove()) + 'px)';
  }
});

window.addEventListener('resize', setHeight);
setHeight();


