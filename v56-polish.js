(function () {
  // Hide the tempo pill unless an exercise accordion is open.
  function sync() {
    var z = document.getElementById('zspd');
    if (!z) return;
    if (document.querySelector('details[open]')) z.style.removeProperty('display');
    else z.style.setProperty('display', 'none', 'important');
  }
  document.addEventListener('toggle', sync, true);
  document.addEventListener('click', function () { setTimeout(sync, 50); }, true);
  setInterval(sync, 600);
  sync();
})();
