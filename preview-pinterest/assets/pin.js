(function () {
  var top = document.getElementById('phcolor');
  if (top) {
    var paint = function () {
      var p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
      top.style.opacity = p;
    };
    addEventListener('scroll', paint, { passive: true });
    paint();
  }
})();
