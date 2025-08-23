/* ---------- Trending slider arrow behaviour ---------- */
const container = document.querySelector('.trending-container');
const leftArrow = document.querySelector('.trending-arrow.left');
const rightArrow = document.querySelector('.trending-arrow.right');

if (container && leftArrow && rightArrow) {
  const scrollByAmount = () => Math.round(container.clientWidth * 0.7); // how much to scroll per click

  leftArrow.addEventListener('click', () => {
    container.scrollBy({ left: -scrollByAmount(), behavior: 'smooth' });
  });

  rightArrow.addEventListener('click', () => {
    container.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });
  });

  // Show/hide arrows depending on scrollable width (optional)
  const updateArrows = () => {
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 5) {
      leftArrow.style.display = 'none';
      rightArrow.style.display = 'none';
    } else {
      leftArrow.style.display = 'flex';
      rightArrow.style.display = 'flex';
    }
  };
  window.addEventListener('resize', updateArrows);
  updateArrows();
}

/* ---------- FAQ - single-open accessible accordion ---------- */
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // close others
    document.querySelectorAll('.accordion-btn').forEach(other => {
      if (other !== btn) {
        other.setAttribute('aria-expanded', 'false');
        other.querySelector('.acc-icon').textContent = '+';
        const panel = other.nextElementSibling;
        if (panel) {
          panel.style.maxHeight = null;
          panel.style.paddingTop = 0;
          panel.style.paddingBottom = 0;
        }
      }
    });

    // toggle current
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const panel = btn.nextElementSibling;
    const icon = btn.querySelector('.acc-icon');

    if (expanded) {
      btn.setAttribute('aria-expanded', 'false');
      if (panel) {
        panel.style.maxHeight = null;
        panel.style.paddingTop = 0;
        panel.style.paddingBottom = 0;
      }
      if (icon) icon.textContent = '+';
    } else {
      btn.setAttribute('aria-expanded', 'true');
      if (panel) {
        panel.style.maxHeight = panel.scrollHeight + 20 + 'px';
        panel.style.paddingTop = '12px';
        panel.style.paddingBottom = '12px';
      }
      if (icon) icon.textContent = '×';
    }
  });
});

/* ---------- prevent demo forms from reloading page ---------- */
document.querySelectorAll('.email-signup').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thanks for providing the email detail');
  });
});
