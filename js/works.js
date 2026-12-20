// سلايدر صور الأعمال: يشتغل بالأسهم وسحب الإصبع وأزرار الكيبورد
document.querySelectorAll(".slider").forEach(function (slider) {
  const track = slider.querySelector(".track");
  const slides = slider.querySelectorAll(".slide");
  const prev = slider.querySelector(".prev");
  const next = slider.querySelector(".next");
  const dotsBox = slider.querySelector(".dots");
  const rtl = getComputedStyle(track).direction === "rtl";
  const total = slides.length;
  let current = 0;

  slides.forEach(function (slide, i) {
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "صورة");
    slide.setAttribute("aria-label", (i + 1) + " من " + total);
  });

  const dots = Array.from(slides, function (slide, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "الصورة " + (i + 1));
    dot.onclick = function () { go(i); };
    dotsBox.appendChild(dot);
    return dot;
  });

  if (total < 2) {
    prev.hidden = next.hidden = dotsBox.hidden = true;
  }

  function go(index) {
    index = Math.max(0, Math.min(total - 1, index));
    const step = track.clientWidth * (index - current);
    track.scrollBy({ left: rtl ? -step : step });
  }

  function update() {
    current = Math.round(Math.abs(track.scrollLeft) / track.clientWidth);
    dots.forEach(function (dot, i) {
      dot.setAttribute("aria-current", i === current ? "true" : "false");
    });
    prev.disabled = current === 0;
    next.disabled = current === total - 1;
  }

  prev.onclick = function () { go(current - 1); };
  next.onclick = function () { go(current + 1); };

  slider.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") { go(rtl ? current + 1 : current - 1); event.preventDefault(); }
    if (event.key === "ArrowRight") { go(rtl ? current - 1 : current + 1); event.preventDefault(); }
  });

  let ticking = false;
  track.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }
  });

  update();
});
