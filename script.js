const dotsEl = document.getElementById('dots');
const chompBtn = document.getElementById('chompBtn');

let dots = 0;

chompBtn.addEventListener('click', () => {
  dots += 10;
  dotsEl.textContent = String(dots);
});
