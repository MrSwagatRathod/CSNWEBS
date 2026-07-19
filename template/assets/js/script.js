// Client template — minimal script.
// Add interactions (sliders, forms, dark mode) as needed.
document.addEventListener('DOMContentLoaded', function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
});
