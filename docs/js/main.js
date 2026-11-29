(function(){
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector("nav.main");
  if (btn && nav) {
    btn.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
    nav.addEventListener("click", function(e){
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll(".filters").forEach(function(bar){
    var root = bar.parentElement;
    var items = [].slice.call(root.querySelectorAll("[data-filter]"));
    var chips = [].slice.call(bar.querySelectorAll(".chip"));
    function apply(value){
      chips.forEach(function(chip){
        chip.setAttribute("aria-pressed", chip.getAttribute("data-value") === value ? "true" : "false");
      });
      items.forEach(function(item){
        var show = value === "all" || item.getAttribute("data-filter") === value;
        item.classList.toggle("is-hidden", !show);
      });
    }
    chips.forEach(function(chip){
      chip.addEventListener("click", function(){ apply(chip.getAttribute("data-value")); });
    });
  });

  var links = [].slice.call(document.querySelectorAll("a.lb"));
  if (links.length) {
    var box = document.createElement("div");
    box.id = "lb";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image");
    box.innerHTML = '<button class="x" aria-label="Close">&times;</button><button class="prev" aria-label="Previous">&#8249;</button><img alt=""><div class="cap"></div><button class="next" aria-label="Next">&#8250;</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img");
    var cap = box.querySelector(".cap");
    var i = 0;
    var last = null;
    function show(k){
      i = (k + links.length) % links.length;
      var a = links[i];
      img.src = a.getAttribute("href");
      img.alt = a.querySelector("img") ? a.querySelector("img").alt : "";
      var caption = a.getAttribute("data-caption") || "";
      var full = a.getAttribute("data-full");
      cap.innerHTML = caption + (full ? ' &middot; <a href="' + full + '">Open original</a>' : "") + " &middot; " + (i + 1) + " / " + links.length;
      box.classList.add("open");
      box.querySelector(".x").focus();
    }
    links.forEach(function(a, k){
      a.addEventListener("click", function(e){
        e.preventDefault();
        last = a;
        show(k);
      });
    });
    function close(){
      box.classList.remove("open");
      img.removeAttribute("src");
      if (last) last.focus();
    }
    box.querySelector(".x").onclick = close;
    box.querySelector(".prev").onclick = function(){ show(i - 1); };
    box.querySelector(".next").onclick = function(){ show(i + 1); };
    box.addEventListener("click", function(e){ if (e.target === box) close(); });
    document.addEventListener("keydown", function(e){
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
      if (e.key === "Tab") {
        var focusable = [].slice.call(box.querySelectorAll("button, a"));
        if (!focusable.length) return;
        var first = focusable[0], lastEl = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });
  }

  function fmt(t){
    if (!isFinite(t)) return "0:00";
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  document.querySelectorAll("audio").forEach(function(audio){
    var ui = document.createElement("div");
    ui.className = "player";
    ui.innerHTML = '<button type="button" class="play" aria-label="Play">&#9654;</button><input type="range" class="seek" min="0" max="1000" value="0" aria-label="Seek"><span class="time">0:00 / 0:00</span>';
    audio.controls = false;
    audio.parentNode.insertBefore(ui, audio.nextSibling);
    var play = ui.querySelector(".play");
    var seek = ui.querySelector(".seek");
    var time = ui.querySelector(".time");
    function paint(){
      var d = audio.duration || 0;
      time.textContent = fmt(audio.currentTime) + " / " + fmt(d);
      if (d && !seek.dataset.drag) seek.value = Math.round((audio.currentTime / d) * 1000);
    }
    play.addEventListener("click", function(){
      if (audio.paused) {
        document.querySelectorAll("audio").forEach(function(other){ if (other !== audio) other.pause(); });
        audio.play();
      } else audio.pause();
    });
    audio.addEventListener("play", function(){ play.innerHTML = "&#10074;&#10074;"; play.setAttribute("aria-label", "Pause"); });
    audio.addEventListener("pause", function(){ play.innerHTML = "&#9654;"; play.setAttribute("aria-label", "Play"); });
    audio.addEventListener("timeupdate", paint);
    audio.addEventListener("loadedmetadata", paint);
    seek.addEventListener("pointerdown", function(){ seek.dataset.drag = "1"; });
    seek.addEventListener("pointerup", function(){ delete seek.dataset.drag; });
    seek.addEventListener("input", function(){
      if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
    });
  });

  var bar = document.querySelector(".read-progress");
  if (bar) {
    function onScroll(){
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";
    }
    document.addEventListener("scroll", onScroll, {passive: true});
    onScroll();
  }

  if (!reduce) {
    var nodes = document.querySelectorAll("main h2, .card, .fact, .timeline li, figure.doc, .note, .warn, blockquote");
    nodes.forEach(function(el, n){
      el.classList.add("reveal");
      el.style.animationDelay = Math.min(n, 10) * 35 + "ms";
    });
  }
})();
