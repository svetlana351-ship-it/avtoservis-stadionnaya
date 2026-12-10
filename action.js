(function () {
  "use strict";

  /* ---------- зоны территории: переключают фото и подпись ---------- */
  var zoneBox = document.querySelector("[data-zones]");
  if (zoneBox) {
    var zonePhoto = zoneBox.querySelector("[data-zone-photo]");
    var zoneName = zoneBox.querySelector("[data-zone-name]");
    var zoneText = zoneBox.querySelector("[data-zone-text]");
    var zoneBtns = Array.prototype.slice.call(zoneBox.querySelectorAll("[data-zone]"));
    var zonesData = [
      { name: "Фасад", text: "Стадионная, 1А: ворота, боксы и вход с улицы", src: "assets/hero.webp", alt: "Фасад автосервиса на Стадионной, 1А" },
      { name: "Боксы", text: "Ворота открыты: машины в работе, ничего не прячем", src: "assets/zone-box.webp", alt: "Открытые ворота боксов автосервиса" },
      { name: "Подъёмник", text: "Ходовая и тормоза: смотрим снизу, а не на глазок", src: "assets/zone-lift.webp", alt: "Мастер работает под машиной на подъёмнике" },
      { name: "Двигатель", text: "Ремонт ДВС и ГБЦ: разбираем, дефектуем, собираем", src: "assets/zone-engine.webp", alt: "Снятый двигатель с коробкой после разборки" },
      { name: "Стенд 3D", text: "Сход-развал на стенде TechnoVector, а не по линейке", src: "assets/zone-stand.webp", alt: "Стенд 3D сход-развала TechnoVector" },
      { name: "Диагностика", text: "Компьютерная диагностика и осмотр перед ремонтом", src: "assets/zone-diag.webp", alt: "Моторный отсек на диагностике" },
      { name: "ГБЦ", text: "Разбираем двигатель, дефектуем и собираем обратно", src: "assets/zone-head.webp", alt: "Разобранный двигатель: головка блока и распредвалы" },
      { name: "Ходовая", text: "Стойки, рычаги и тормоза – на подъёмнике", src: "assets/zone-susp.webp", alt: "Машина на подъёмнике в боксе" }
    ];
    var zoneCurrent = 0;
    var zoneTimer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function paintZone(i) {
      var z = zonesData[i];
      if (!z || i === zoneCurrent) return;
      zoneCurrent = i;
      if (zoneName) zoneName.textContent = z.name;
      if (zoneText) zoneText.textContent = z.text;
      zoneBtns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });

      if (!zonePhoto) return;
      zonePhoto.classList.add("is-swap");
      window.setTimeout(function () {
        zonePhoto.src = z.src;
        zonePhoto.alt = z.alt;
        var done = function () { zonePhoto.classList.remove("is-swap"); };
        if (zonePhoto.decode) { zonePhoto.decode().then(done).catch(done); } else { done(); }
      }, reduce ? 0 : 160);
    }

    function stopZones() { if (zoneTimer) { clearInterval(zoneTimer); zoneTimer = null; } }
    function startZones() {
      if (reduce) return;
      stopZones();
      zoneTimer = setInterval(function () { paintZone((zoneCurrent + 1) % zonesData.length); }, 5200);
    }

    zoneBtns.forEach(function (b, i) {
      b.addEventListener("click", function () { stopZones(); paintZone(i); });
      b.addEventListener("pointerenter", function () { stopZones(); paintZone(i); });
    });
    zoneBox.addEventListener("focusin", stopZones);
    startZones();
  }

  /* ---------- отзывы-открытки ---------- */
  var ts = document.querySelector("[data-ts]");
  if (ts) {
    var tsCards = Array.prototype.slice.call(ts.querySelectorAll("[data-ts-card]"));

    tsCards.forEach(function (card) {
      var btn = card.querySelector("[data-ts-toggle]");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var open = card.classList.contains("is-open");
        tsCards.forEach(function (other) {
          other.classList.remove("is-open");
          var ob = other.querySelector("[data-ts-toggle]");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (!open) {
          card.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    if ("IntersectionObserver" in window) {
      var tsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            tsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      tsCards.forEach(function (card) { tsObserver.observe(card); });
    } else {
      tsCards.forEach(function (card) { card.classList.add("is-in"); });
    }
  }

  /* ---------- нижняя панель: показываем после первого экрана ---------- */
  var dock = document.querySelector(".dock");
  if (dock) {
    var dockTick = function () {
      if (window.innerWidth > 720) { dock.classList.remove("is-on"); return; }
      if (window.scrollY > 420) dock.classList.add("is-on");
      else dock.classList.remove("is-on");
    };
    window.addEventListener("scroll", dockTick, { passive: true });
    dockTick();
  }

})();
