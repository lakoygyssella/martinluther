/*
 * JavaScript untuk website GMIM Martin Luther Warembungan:
 * - Toggle navigasi mobile
 * - Graceful placeholder untuk gambar yang belum ditambahkan ke assets/images/
 * - Filter Events (status, kategori, tahun)
 * - Halaman Detail Event (?id=...) dengan album foto & video
 * - Filter News & halaman Detail Artikel (?id=...)
 * - Filter Gallery + tampilan fullscreen foto via <dialog>
 * - Ayat Alkitab hari ini & filter tema ayat
 * - Tombol bagikan ke WhatsApp & salin tautan
 */

(function () {
  "use strict";

  var data = window.MARTIN_LUTHER_DATA;

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function buildWhatsAppUrl(message) {
    return "https://wa.me/?text=" + encodeURIComponent(message);
  }

  function prefixPath(relativePath, isNested) {
    if (!relativePath) {
      return "";
    }
    if (/^https?:\/\//i.test(relativePath)) {
      return relativePath;
    }
    return isNested ? "../" + relativePath : relativePath;
  }

  function getDailyVerse() {
    var list = (data && data.dailyVerses) || [];
    if (!list.length) {
      return null;
    }
    var today = new Date();
    var dayKey = today.getFullYear() * 372 + (today.getMonth() + 1) * 31 + today.getDate();
    return list[dayKey % list.length];
  }

  var PROFILE_PHOTOS_KEY = "gmim_ml_profile_photos_v1";

  function loadCustomProfilePhotos() {
    try {
      var raw = window.localStorage.getItem(PROFILE_PHOTOS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCustomProfilePhoto(id, dataUrl) {
    var map = loadCustomProfilePhotos();
    if (dataUrl) {
      map[id] = dataUrl;
    } else {
      delete map[id];
    }
    try {
      window.localStorage.setItem(PROFILE_PHOTOS_KEY, JSON.stringify(map));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getPersonPhotoSrc(person) {
    if (!person || person.group !== "Pendeta") return "";
    var custom = loadCustomProfilePhotos();
    if (person.id && custom[person.id]) {
      return custom[person.id];
    }
    return person.photo || "";
  }

  function resizeImageToDataUrl(file, maxSize, callback) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        var w = Math.max(1, Math.round(img.width * scale));
        var h = Math.max(1, Math.round(img.height * scale));
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        try {
          callback(null, canvas.toDataURL("image/jpeg", 0.84));
        } catch (err) {
          callback(err);
        }
      };
      img.onerror = function () {
        callback(new Error("File gambar tidak dapat dibaca."));
      };
      img.src = ev.target.result;
    };
    reader.onerror = function () {
      callback(new Error("Gagal membaca file."));
    };
    reader.readAsDataURL(file);
  }

  /* Fallback aman untuk logo GMIM jika offline/gagal dimuat */
  function setupBrandLogoFallback() {
    var logos = document.querySelectorAll("img[data-logo='true']");
    logos.forEach(function (img) {
      function showFallback() {
        var mark = img.closest(".brand-mark");
        if (!mark) return;
        img.style.display = "none";
        if (!mark.querySelector(".brand-logo-fallback")) {
          var span = document.createElement("span");
          span.className = "brand-logo-fallback";
          span.textContent = "GM";
          mark.appendChild(span);
        }
      }
      img.addEventListener("error", showFallback);
      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });
  }

  /* Toggle menu navigasi mobile */
  function setupMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) {
      return;
    }
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* Graceful placeholder untuk foto yang belum tersedia di assets/images/ */
  function markImageAsPlaceholder(img) {
    if (!img || img.id === "photo-viewer-img") {
      return;
    }
    var figure = img.closest("figure");
    if (!figure || figure.classList.contains("img-placeholder")) {
      return;
    }
    figure.classList.add("img-placeholder");
    var box = document.createElement("div");
    box.className = "placeholder-frame";
    var label = img.getAttribute("alt") || "Foto Dokumentasi Gereja";
    box.innerHTML =
      "<span class=\"placeholder-badge\">Slot Foto</span>" +
      "<span class=\"placeholder-label\">" + escapeHtml(label) + "</span>";
    figure.insertBefore(box, figure.firstChild);
  }

  function applyImagePlaceholders(root) {
    var imgs = (root || document).querySelectorAll("img");
    imgs.forEach(function (img) {
      if (img.id === "photo-viewer-img" || img.getAttribute("data-monogram") === "true" || img.getAttribute("data-logo") === "true") {
        if (img.getAttribute("data-monogram") === "true") {
          img.addEventListener("error", function () {
            img.style.display = "none";
          });
          if (img.complete && img.naturalWidth === 0) {
            img.style.display = "none";
          }
        }
        return;
      }
      img.addEventListener("error", function () {
        markImageAsPlaceholder(img);
      });
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
        markImageAsPlaceholder(img);
      }
    });
  }

  function openPhotoDialog(src, alt, caption) {
    var dialog = document.getElementById("photo-viewer-dialog");
    var img = document.getElementById("photo-viewer-img");
    var cap = document.getElementById("photo-viewer-caption");
    if (!dialog || !img || !cap) {
      return;
    }
    img.src = src;
    img.alt = alt || "";
    cap.textContent = caption || alt || "";
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "open");
    }
  }

  function setupPhotoDialog() {
    var dialog = document.getElementById("photo-viewer-dialog");
    var closeBtn = document.getElementById("photo-viewer-close");
    if (!dialog) {
      return;
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        if (typeof dialog.close === "function") {
          dialog.close();
        } else {
          dialog.removeAttribute("open");
        }
      });
    }
    dialog.addEventListener("click", function (ev) {
      if (ev.target === dialog && typeof dialog.close === "function") {
        dialog.close();
      }
    });
  }

  /* Shared media availability helpers (media nyata selalu di depan) */
  function probeImageExists(src, done) {
    if (!src) {
      done(false);
      return;
    }
    var image = new Image();
    image.onload = function () { done(true); };
    image.onerror = function () { done(false); };
    image.src = src;
  }

  function probeVideoExists(src, done) {
    if (!src) {
      done(false);
      return;
    }
    var video = document.createElement("video");
    var settled = false;
    function finish(ok) {
      if (settled) return;
      settled = true;
      done(ok);
    }
    video.preload = "metadata";
    video.onloadedmetadata = function () { finish(true); };
    video.onerror = function () { finish(false); };
    video.src = src;
    video.load();
  }

  function findAvailableEventMedia(ev, done) {
    var imageCandidates = [];
    function addImage(src, alt) {
      if (src && !imageCandidates.some(function (item) { return item.src === src; })) {
        imageCandidates.push({ src: src, alt: alt || ev.title });
      }
    }
    addImage(ev.coverImage, ev.coverAlt);
    (ev.photos || []).forEach(function (photo) { addImage(photo.src, photo.alt); });
    (ev.videos || []).forEach(function (video) { addImage(video.poster, video.title); });

    function tryImage(index) {
      if (index >= imageCandidates.length) {
        tryVideo(0);
        return;
      }
      var candidate = imageCandidates[index];
      probeImageExists(candidate.src, function (ok) {
        if (ok) {
          var hasVideo = (ev.videos || []).length > 0;
          done({ type: "image", src: candidate.src, alt: candidate.alt, hasVideo: hasVideo });
        } else {
          tryImage(index + 1);
        }
      });
    }

    function tryVideo(index) {
      var videos = ev.videos || [];
      if (index >= videos.length) {
        done(null);
        return;
      }
      var item = videos[index];
      probeVideoExists(item.src, function (ok) {
        if (ok) {
          done({ type: "video", src: item.src, poster: item.poster || "", alt: item.title || ev.title, hasVideo: true });
        } else {
          tryVideo(index + 1);
        }
      });
    }

    tryImage(0);
  }

  /* 1. Home Page */
  function renderHome() {
    if (!data) return;

    var verseBox = document.getElementById("home-daily-verse");
    if (verseBox) {
      var verse = getDailyVerse();
      if (verse) {
        verseBox.innerHTML =
          "<blockquote><p>&ldquo;" + escapeHtml(verse.text) + "&rdquo;</p>" +
          "<footer>&mdash; <cite>" + escapeHtml(verse.reference) + "</cite> &bull; " + escapeHtml(verse.theme) + "</footer></blockquote>";
      }
    }

    var latestEventsEl = document.getElementById("home-latest-events");
    if (latestEventsEl) {
      function renderLatestEvents(entries) {
        var orderedEntries = entries.sort(function (a, b) {
          return Number(Boolean(b.media)) - Number(Boolean(a.media)) || a.index - b.index;
        });
        var mediaEntries = orderedEntries.filter(function (entry) { return entry.media; });
        var textEntries = orderedEntries.filter(function (entry) { return !entry.media; });

        function eventStatusBadge(ev) {
          var badgeClass = ev.status === "upcoming" ? "badge-upcoming" : "badge-past";
          var statusLabel = ev.status === "upcoming" ? "Mendatang" : "Arsip";
          return "<span class=\"badge " + badgeClass + "\">" + escapeHtml(statusLabel) + "</span>";
        }

        function renderMediaEvent(entry) {
          var ev = entry.event;
          var detailHref = "events/event-detail.html?id=" + encodeURIComponent(ev.id);
          var waText = ev.title + "\nTanggal: " + ev.dateLabel + "\nLokasi: " + ev.location;
          var mediaMarkup = entry.media.type === "video"
            ? "<figure class=\"card-media\"><video controls preload=\"metadata\" poster=\"" + escapeHtml(entry.media.poster) + "\" aria-label=\"" + escapeHtml(entry.media.alt) + "\"><source src=\"" + escapeHtml(entry.media.src) + "\" type=\"video/mp4\">Browser Anda tidak mendukung pemutaran video.</video></figure>"
            : "<figure class=\"card-media\"><img src=\"" + escapeHtml(entry.media.src) + "\" alt=\"" + escapeHtml(entry.media.alt) + "\"></figure>";
          var mediaTypeBadge = entry.media.hasVideo
            ? "<span class=\"badge badge-blue\">Foto &amp; Video</span>"
            : "<span class=\"badge badge-category\">Foto</span>";
          return (
            "<article class=\"card home-event-card\">" +
            mediaMarkup +
            "<div class=\"badge-row\">" +
            eventStatusBadge(ev) +
            "<span class=\"badge badge-category\">" + escapeHtml(ev.category) + "</span>" +
            mediaTypeBadge +
            "</div>" +
            "<h3><a href=\"" + detailHref + "\">" + escapeHtml(ev.title) + "</a></h3>" +
            "<p class=\"card-meta\"><strong>Tanggal:</strong> <time datetime=\"" + escapeHtml(ev.date) + "\">" + escapeHtml(ev.dateLabel) + "</time><br>" +
            "<strong>Lokasi:</strong> " + escapeHtml(ev.location) + "</p>" +
            "<p>" + escapeHtml(ev.summary) + "</p>" +
            "<div class=\"card-footer\">" +
            "<a href=\"" + detailHref + "\">Detail Kegiatan &rarr;</a>" +
            "<a href=\"" + escapeHtml(buildWhatsAppUrl(waText)) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Share WA</a>" +
            "</div>" +
            "</article>"
          );
        }

        function renderTextEvent(entry) {
          var ev = entry.event;
          var detailHref = "events/event-detail.html?id=" + encodeURIComponent(ev.id);
          return (
            "<article class=\"home-text-event-card\">" +
            "<div class=\"badge-row\">" + eventStatusBadge(ev) +
            "<span class=\"badge badge-category\">" + escapeHtml(ev.category) + "</span></div>" +
            "<h4><a href=\"" + detailHref + "\">" + escapeHtml(ev.title) + "</a></h4>" +
            "<p class=\"card-meta\"><time datetime=\"" + escapeHtml(ev.date) + "\">" + escapeHtml(ev.dateLabel) + "</time></p>" +
            "<p>" + escapeHtml(ev.summary) + "</p>" +
            "<a href=\"" + detailHref + "\">Detail Kegiatan &rarr;</a>" +
            "</article>"
          );
        }

        var groups = "";
        if (mediaEntries.length) {
          groups +=
            "<section class=\"home-event-group\">" +
            "<h3 class=\"home-event-group-title\">Kegiatan dengan Dokumentasi Foto / Video</h3>" +
            "<div class=\"card-grid\">" + mediaEntries.map(renderMediaEvent).join("") + "</div>" +
            "</section>";
        }
        if (textEntries.length) {
          groups +=
            "<section class=\"home-event-group\">" +
            "<h3 class=\"home-event-group-title\">Kegiatan Lainnya</h3>" +
            "<div class=\"home-text-event-grid\">" + textEntries.map(renderTextEvent).join("") + "</div>" +
            "</section>";
        }
        latestEventsEl.innerHTML = groups || "<div class=\"info-panel\"><p>Belum ada kegiatan. <a href=\"events.html\">Lihat semua kegiatan &amp; arsip jemaat.</a></p></div>";
        applyImagePlaceholders(latestEventsEl);
      }

      if (data.events.length) {
        var eventEntries = new Array(data.events.length);
        var pendingMedia = data.events.length;
        data.events.forEach(function (ev, index) {
          findAvailableEventMedia(ev, function (media) {
            eventEntries[index] = { event: ev, media: media, index: index };
            pendingMedia -= 1;
            if (pendingMedia === 0) renderLatestEvents(eventEntries);
          });
        });
      } else {
        latestEventsEl.innerHTML = "<div class=\"info-panel\"><p>Belum ada kegiatan. <a href=\"events.html\">Lihat semua kegiatan &amp; arsip jemaat.</a></p></div>";
      }
    }

    var latestNewsEl = document.getElementById("home-latest-news");
    if (latestNewsEl) {
      var topNews = data.news.slice(0, 3);
      latestNewsEl.innerHTML = topNews.map(function (item) {
        var href = "news/article-detail.html?id=" + encodeURIComponent(item.id);
        return (
          "<article class=\"card\">" +
          "<div class=\"badge-row\"><span class=\"badge badge-blue\">" + escapeHtml(item.category) + "</span></div>" +
          "<h3><a href=\"" + href + "\">" + escapeHtml(item.title) + "</a></h3>" +
          "<p class=\"card-meta\"><time datetime=\"" + escapeHtml(item.date) + "\">" + escapeHtml(item.dateLabel) + "</time> &bull; " + escapeHtml(item.author) + "</p>" +
          "<p>" + escapeHtml(item.summary) + "</p>" +
          "<div class=\"card-footer\"><a href=\"" + href + "\">Baca Selengkapnya &rarr;</a></div>" +
          "</article>"
        );
      }).join("");
    }
  }

  /* 2. Events Listing Page */
  function renderEventsList() {
    if (!data) return;
    var container = document.getElementById("events-list-container");
    if (!container) {
      return;
    }

    var statusSelect = document.getElementById("filter-event-status");
    var categorySelect = document.getElementById("filter-event-category");
    var yearSelect = document.getElementById("filter-event-year");
    var resetBtn = document.getElementById("filter-event-reset");
    var countEl = document.getElementById("events-result-count");

    var categories = [];
    var years = [];
    data.events.forEach(function (ev) {
      if (categories.indexOf(ev.category) === -1) categories.push(ev.category);
      if (years.indexOf(ev.year) === -1) years.push(ev.year);
    });
    years.sort(function (a, b) { return b - a; });

    if (categorySelect && categorySelect.options.length <= 1) {
      categories.forEach(function (cat) {
        var opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        categorySelect.appendChild(opt);
      });
    }
    if (yearSelect && yearSelect.options.length <= 1) {
      years.forEach(function (yr) {
        var opt = document.createElement("option");
        opt.value = String(yr);
        opt.textContent = String(yr);
        yearSelect.appendChild(opt);
      });
    }

    function renderEventCard(entry) {
      var ev = entry.event || entry;
      var media = entry.media || null;
      var detailHref = "events/event-detail.html?id=" + encodeURIComponent(ev.id);
      var waMessage =
        ev.title + " - GMIM Martin Luther Warembungan\n" +
        "Tanggal: " + ev.dateLabel + " (" + ev.time + ")\n" +
        "Lokasi: " + ev.location + "\n" +
        "Detail: " + window.location.href.replace(/events\.html.*$/i, "") + detailHref;
      var badgeClass = ev.status === "upcoming" ? "badge-upcoming" : "badge-past";
      var statusLabel = ev.status === "upcoming" ? "Upcoming" : "Past Event";
      var mediaBadge = media && media.hasVideo ? "<span class=\"badge badge-blue\">Foto &amp; Video</span>" : "";
      var thumbSrc = media && media.type === "image" ? media.src : ev.coverImage;
      var thumbAlt = media && media.alt ? media.alt : ev.coverAlt;

      return (
        "<article class=\"card\">" +
        "<figure class=\"card-media\">" +
        "<img src=\"" + escapeHtml(thumbSrc) + "\" alt=\"" + escapeHtml(thumbAlt) + "\">" +
        "</figure>" +
        "<div class=\"badge-row\">" +
        "<span class=\"badge " + badgeClass + "\">" + escapeHtml(statusLabel) + "</span>" +
        "<span class=\"badge badge-category\">" + escapeHtml(ev.category) + "</span>" +
        "<span class=\"badge badge-blue\">" + escapeHtml(String(ev.year)) + "</span>" +
        mediaBadge +
        "</div>" +
        "<h4><a href=\"" + detailHref + "\">" + escapeHtml(ev.title) + "</a></h4>" +
        "<p class=\"card-meta\">" +
        "<strong>Tanggal:</strong> <time datetime=\"" + escapeHtml(ev.date) + "\">" + escapeHtml(ev.dateLabel) + "</time><br>" +
        "<strong>Waktu:</strong> " + escapeHtml(ev.time) + "<br>" +
        "<strong>Lokasi:</strong> " + escapeHtml(ev.location) + "<br>" +
        "<strong>Dokumentasi:</strong> " + ev.photos.length + " foto &bull; " + ev.videos.length + " video" +
        "</p>" +
        "<p>" + escapeHtml(ev.summary) + "</p>" +
        "<div class=\"card-footer\">" +
        "<a href=\"" + detailHref + "\" class=\"btn btn-primary btn-sm\">Lihat Detail &amp; Arsip</a>" +
        "<a href=\"" + escapeHtml(buildWhatsAppUrl(waMessage)) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-outline-blue btn-sm\">Share WA</a>" +
        "</div>" +
        "</article>"
      );
    }

    var eventMediaCache = null;

    function withEventMedia(callback) {
      if (eventMediaCache) {
        callback(eventMediaCache);
        return;
      }
      if (!data.events.length) {
        eventMediaCache = [];
        callback(eventMediaCache);
        return;
      }
      var results = new Array(data.events.length);
      var pending = data.events.length;
      data.events.forEach(function (ev, index) {
        findAvailableEventMedia(ev, function (media) {
          results[index] = { event: ev, media: media, index: index };
          pending -= 1;
          if (pending === 0) {
            eventMediaCache = results;
            callback(results);
          }
        });
      });
    }

    function update() {
      withEventMedia(function (entries) {
        var statusVal = statusSelect ? statusSelect.value : "all";
        var catVal = categorySelect ? categorySelect.value : "all";
        var yearVal = yearSelect ? yearSelect.value : "all";

        var filtered = entries.filter(function (entry) {
          var ev = entry.event;
          if (statusVal !== "all" && ev.status !== statusVal) return false;
          if (catVal !== "all" && ev.category !== catVal) return false;
          if (yearVal !== "all" && String(ev.year) !== yearVal) return false;
          return true;
        });

        /* Urutkan: kegiatan dengan dokumentasi nyata (foto/video) selalu di awal */
        var withMedia = filtered.filter(function (entry) { return Boolean(entry.media); });
        var withoutMedia = filtered.filter(function (entry) { return !entry.media; });

        if (countEl) {
          countEl.textContent = "Menampilkan " + filtered.length + " kegiatan (" + withMedia.length + " dengan dokumentasi foto/video, " + withoutMedia.length + " belum ada dokumentasi).";
        }

        var html = "";
        if (!filtered.length) {
          html = "<div class=\"info-panel\"><p>Tidak ada kegiatan yang sesuai dengan filter.</p></div>";
        } else {
          if (withMedia.length) {
            html += "<section id=\"documented-events\" class=\"events-group\"><h3 class=\"events-group-title\">Kegiatan &amp; Ibadah dengan Dokumentasi Foto / Video</h3><div class=\"card-grid\">" + withMedia.map(renderEventCard).join("") + "</div></section>";
          }
          if (withoutMedia.length) {
            html += "<section id=\"other-events\" class=\"events-group\"><h3 class=\"events-group-title\">Kegiatan Mendatang &amp; Arsip Lainnya</h3><div class=\"card-grid\">" + withoutMedia.map(renderEventCard).join("") + "</div></section>";
          }
        }
        container.innerHTML = html;
        applyImagePlaceholders(container);
      });
    }

    if (statusSelect) statusSelect.addEventListener("change", update);
    if (categorySelect) categorySelect.addEventListener("change", update);
    if (yearSelect) yearSelect.addEventListener("change", update);
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (statusSelect) statusSelect.value = "all";
        if (categorySelect) categorySelect.value = "all";
        if (yearSelect) yearSelect.value = "all";
        update();
      });
    }

    update();
  }

  /* Pilih maksimal 4 slide media: maksimal 2 video + 2 foto, atau hingga 4 full foto */
  function buildPreviewSlides(ev, isNested) {
    var videos = (ev.videos || []).slice(0, 2);
    var remaining = Math.max(0, 4 - videos.length);
    var photos = (ev.photos || []).slice(0, remaining);
    var slides = [];
    videos.forEach(function (v) {
      slides.push({
        type: "video",
        src: prefixPath(v.src, isNested),
        poster: prefixPath(v.poster, isNested),
        alt: v.title || ev.title,
        caption: v.description || v.title || ""
      });
    });
    photos.forEach(function (p) {
      slides.push({
        type: "photo",
        src: prefixPath(p.src, isNested),
        alt: p.alt || ev.title,
        caption: p.caption || p.alt || ""
      });
    });
    return slides;
  }

  function renderCarouselHtml(slides, carouselId) {
    var slidesHtml = slides.map(function (s, idx) {
      var activeClass = idx === 0 ? " is-active" : "";
      var badgeClass = s.type === "video" ? "media-slide-badge is-video" : "media-slide-badge";
      var badgeLabel = s.type === "video" ? "Video" : "Foto";
      var inner = s.type === "video"
        ? "<video controls preload=\"metadata\" poster=\"" + escapeHtml(s.poster || "") + "\"><source src=\"" + escapeHtml(s.src) + "\" type=\"video/mp4\">Browser Anda tidak mendukung pemutaran video.</video>"
        : "<img src=\"" + escapeHtml(s.src) + "\" alt=\"" + escapeHtml(s.alt) + "\">";
      return (
        "<figure class=\"media-slide" + activeClass + "\" data-index=\"" + idx + "\" data-caption=\"" + escapeHtml(s.caption) + "\">" +
        "<span class=\"" + badgeClass + "\">" + badgeLabel + "</span>" +
        inner +
        "</figure>"
      );
    }).join("");

    var dotsHtml = slides.length > 1
      ? "<div class=\"media-carousel-dots\">" + slides.map(function (_, idx) {
          return "<button type=\"button\" class=\"carousel-dot" + (idx === 0 ? " is-active" : "") + "\" data-index=\"" + idx + "\" aria-label=\"Slide " + (idx + 1) + "\"></button>";
        }).join("") + "</div>"
      : "";

    var navBtns = slides.length > 1
      ? "<button type=\"button\" class=\"carousel-btn prev\" aria-label=\"Slide sebelumnya\">&lsaquo;</button>" +
        "<button type=\"button\" class=\"carousel-btn next\" aria-label=\"Slide berikutnya\">&rsaquo;</button>"
      : "";

    return (
      "<div class=\"media-carousel\" id=\"" + escapeHtml(carouselId) + "\">" +
      "<div class=\"media-carousel-stage\">" +
      slidesHtml +
      "<span class=\"media-slide-counter\">1 / " + slides.length + "</span>" +
      navBtns +
      "</div>" +
      "<div class=\"media-carousel-bar\">" +
      "<p class=\"media-carousel-caption\">" + escapeHtml(slides[0].caption) + "</p>" +
      dotsHtml +
      "</div>" +
      "</div>"
    );
  }

  function setupCarousel(carouselId) {
    var root = document.getElementById(carouselId);
    if (!root) return;
    var slides = root.querySelectorAll(".media-slide");
    var dots = root.querySelectorAll(".carousel-dot");
    var counter = root.querySelector(".media-slide-counter");
    var captionEl = root.querySelector(".media-carousel-caption");
    var prevBtn = root.querySelector(".carousel-btn.prev");
    var nextBtn = root.querySelector(".carousel-btn.next");
    if (!slides.length) return;

    var current = 0;

    function goTo(index) {
      var prevVideo = slides[current].querySelector("video");
      if (prevVideo && typeof prevVideo.pause === "function") {
        prevVideo.pause();
      }
      slides[current].classList.remove("is-active");
      if (dots[current]) dots[current].classList.remove("is-active");

      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      if (dots[current]) dots[current].classList.add("is-active");
      if (counter) counter.textContent = (current + 1) + " / " + slides.length;
      if (captionEl) captionEl.textContent = slides[current].getAttribute("data-caption") || "";
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goTo(parseInt(dot.getAttribute("data-index"), 10) || 0);
      });
    });
  }

  /* 3. Event Detail Page */
  function renderEventDetail() {
    if (!data) return;
    var container = document.getElementById("event-detail-container");
    if (!container) {
      return;
    }

    var id = getParam("id");
    var ev = data.events.find(function (item) { return item.id === id; }) || data.events[0];
    if (!ev) {
      container.innerHTML = "<div class=\"info-panel\"><p>Data kegiatan tidak ditemukan. <a href=\"../events.html\">Kembali ke daftar kegiatan</a>.</p></div>";
      return;
    }

    document.title = ev.title + " - GMIM Martin Luther Warembungan";

    var waMessage =
      ev.title + " - GMIM Martin Luther Warembungan\n" +
      "Tanggal: " + ev.dateLabel + " (" + ev.time + ")\n" +
      "Lokasi: " + ev.location + "\n" +
      "Ringkasan: " + ev.summary + "\n" +
      window.location.href;

    var badgeClass = ev.status === "upcoming" ? "badge-upcoming" : "badge-past";
    var statusLabel = ev.status === "upcoming" ? "Kegiatan Mendatang" : "Arsip Kegiatan";
    var totalPhotos = (ev.photos || []).length;
    var totalVideos = (ev.videos || []).length;
    var totalMedia = totalPhotos + totalVideos;
    var slides = buildPreviewSlides(ev, true);
    var galleryHref = "../gallery.html?event=" + encodeURIComponent(ev.id);

    var mediaSectionHtml = "";
    if (!slides.length) {
      mediaSectionHtml =
        "<div class=\"media-empty-card\">" +
        "<p>Belum ada dokumentasi foto atau video untuk kegiatan ini.</p>" +
        "<a href=\"../gallery.html\" class=\"btn btn-outline-blue btn-sm\">Jelajahi Galeri Utama &rarr;</a>" +
        "</div>";
    } else {
      mediaSectionHtml =
        renderCarouselHtml(slides, "event-media-carousel") +
        "<div class=\"media-gallery-cta\">" +
        "<span>Menampilkan pratinjau " + slides.length + " slide (maks. 4 slide: hingga 2 video &amp; 2 foto / 4 foto). Total arsip: <strong>" + totalPhotos + " foto &bull; " + totalVideos + " video</strong>.</span>" +
        "<a href=\"" + galleryHref + "\" class=\"btn btn-secondary btn-sm\">Buka Semua (" + totalMedia + ") di Galeri &rarr;</a>" +
        "</div>";
    }

    container.innerHTML =
      "<article class=\"detail-article\">" +
      "<div class=\"badge-row\">" +
      "<span class=\"badge " + badgeClass + "\">" + escapeHtml(statusLabel) + "</span>" +
      "<span class=\"badge badge-category\">" + escapeHtml(ev.category) + "</span>" +
      "<span class=\"badge badge-blue\">" + escapeHtml(String(ev.year)) + "</span>" +
      "</div>" +
      "<h2>" + escapeHtml(ev.title) + "</h2>" +
      "<section class=\"detail-section\">" +
      "<h3>Dokumentasi Pratinjau</h3>" +
      mediaSectionHtml +
      "</section>" +
      "<section class=\"detail-section\"><h3>Informasi Kegiatan</h3><dl class=\"info-list\">" +
      "<dt>Tanggal</dt><dd><time datetime=\"" + escapeHtml(ev.date) + "\">" + escapeHtml(ev.dateLabel) + "</time></dd>" +
      "<dt>Waktu</dt><dd>" + escapeHtml(ev.time) + "</dd>" +
      "<dt>Lokasi</dt><dd>" + escapeHtml(ev.location) + "</dd>" +
      "<dt>Kategori</dt><dd>" + escapeHtml(ev.category) + "</dd>" +
      "</dl>" +
      "<div class=\"btn-group\">" +
      "<a href=\"" + escapeHtml(buildWhatsAppUrl(waMessage)) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary\">Bagikan ke WhatsApp</a>" +
      "<button type=\"button\" id=\"copy-event-link\" class=\"btn btn-outline-blue\">Salin Tautan Kegiatan</button>" +
      "</div>" +
      "</section>" +
      "<section class=\"detail-section\"><h3>Deskripsi &amp; Rangkuman Kegiatan</h3>" +
      ev.description.map(function (para) { return "<p>" + escapeHtml(para) + "</p>"; }).join("") +
      "</section>" +
      "</article>";

    setupCarousel("event-media-carousel");
    applyImagePlaceholders(container);

    var copyBtn = document.getElementById("copy-event-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(function () {
            copyBtn.textContent = "Tautan Disalin";
          });
        } else {
          window.prompt("Salin tautan berikut:", window.location.href);
        }
      });
    }
  }

  /* 4. News Listing Page */
  function renderNewsList() {
    if (!data) return;
    var container = document.getElementById("news-list-container");
    if (!container) {
      return;
    }

    var categorySelect = document.getElementById("filter-news-category");

    function update() {
      var catVal = categorySelect ? categorySelect.value : "all";
      var filtered = data.news.filter(function (item) {
        return catVal === "all" || item.category === catVal;
      });

      if (!filtered.length) {
        container.innerHTML = "<div class=\"info-panel\"><p>Belum ada konten pada kategori ini.</p></div>";
        return;
      }

      container.innerHTML = "<div class=\"card-grid\">" + filtered.map(function (item) {
        var href = "news/article-detail.html?id=" + encodeURIComponent(item.id);
        var waMsg = item.title + " (" + item.category + ")\n" + item.summary;
        return (
          "<article class=\"card\">" +
          "<div class=\"badge-row\"><span class=\"badge badge-blue\">" + escapeHtml(item.category) + "</span></div>" +
          "<h3><a href=\"" + href + "\">" + escapeHtml(item.title) + "</a></h3>" +
          "<p class=\"card-meta\"><time datetime=\"" + escapeHtml(item.date) + "\">" + escapeHtml(item.dateLabel) + "</time> &bull; Oleh: " + escapeHtml(item.author) + "</p>" +
          "<p>" + escapeHtml(item.summary) + "</p>" +
          "<div class=\"card-footer\">" +
          "<a href=\"" + href + "\" class=\"btn btn-primary btn-sm\">Baca Detail</a>" +
          "<a href=\"" + escapeHtml(buildWhatsAppUrl(waMsg)) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-outline-blue btn-sm\">Share WA</a>" +
          "</div>" +
          "</article>"
        );
      }).join("") + "</div>";
    }

    if (categorySelect) {
      categorySelect.addEventListener("change", update);
    }
    update();
  }

  /* 5. News Detail Page */
  function renderArticleDetail() {
    if (!data) return;
    var container = document.getElementById("article-detail-container");
    if (!container) {
      return;
    }

    var id = getParam("id");
    var item = data.news.find(function (n) { return n.id === id; }) || data.news[0];
    if (!item) {
      container.innerHTML = "<div class=\"info-panel\"><p>Artikel tidak ditemukan. <a href=\"../news.html\">Kembali ke News &amp; Announcements</a>.</p></div>";
      return;
    }

    document.title = item.title + " - GMIM Martin Luther Warembungan";
    var waMsg = item.title + "\n" + item.dateLabel + "\n" + window.location.href;

    container.innerHTML =
      "<article class=\"detail-article\">" +
      "<div class=\"badge-row\"><span class=\"badge badge-blue\">" + escapeHtml(item.category) + "</span></div>" +
      "<h2>" + escapeHtml(item.title) + "</h2>" +
      "<p class=\"card-meta\"><time datetime=\"" + escapeHtml(item.date) + "\">" + escapeHtml(item.dateLabel) + "</time> &bull; Oleh: " + escapeHtml(item.author) + "</p>" +
      "<section class=\"detail-section\">" +
      item.content.map(function (para) { return "<p>" + escapeHtml(para) + "</p>"; }).join("") +
      (item.externalUrl
        ? "<p class=\"btn-group\"><a href=\"" + escapeHtml(item.externalUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">" + escapeHtml(item.externalLabel || "Buka Tautan Terkait") + " &rarr;</a></p>"
        : "") +
      "</section>" +
      "<section class=\"detail-section\"><h3>Bagikan Artikel</h3>" +
      "<div class=\"btn-group\">" +
      "<a href=\"" + escapeHtml(buildWhatsAppUrl(waMsg)) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary\">Bagikan ke WhatsApp</a>" +
      "<button type=\"button\" id=\"copy-article-link\" class=\"btn btn-outline-blue\">Salin Tautan</button>" +
      "</div>" +
      "</section>" +
      "</article>";

    var copyBtn = document.getElementById("copy-article-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(function () {
            copyBtn.textContent = "Tautan Disalin";
          });
        } else {
          window.prompt("Salin tautan berikut:", window.location.href);
        }
      });
    }
  }

  /* 6. Gallery Page */
  function bindPhotoButtons(root) {
    var buttons = root.querySelectorAll(".js-open-photo");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPhotoDialog(
          btn.getAttribute("data-src"),
          btn.getAttribute("data-alt"),
          btn.getAttribute("data-caption")
        );
      });
    });
  }

  function renderGallery() {
    if (!data) return;
    var photosEl = document.getElementById("gallery-photos-container");
    var videosEl = document.getElementById("gallery-videos-container");
    var albumsEl = document.getElementById("gallery-albums-container");
    if (!photosEl && !videosEl) {
      return;
    }

    var eventId = getParam("event");
    var activeEvent = eventId ? data.events.find(function (ev) { return ev.id === eventId; }) : null;
    var filterBar = document.querySelector(".filter-bar");

    /* Jika dibuka dari tombol "Lihat Semua di Galeri" pada kegiatan tertentu */
    if (activeEvent) {
      if (filterBar) filterBar.style.display = "none";
      var albumSection = document.getElementById("album-kegiatan");
      if (albumSection) {
        var banner = document.createElement("div");
        banner.className = "gallery-event-banner";
        banner.innerHTML =
          "<div>" +
          "<span class=\"eyebrow\">Dokumentasi Lengkap Kegiatan</span>" +
          "<h3>" + escapeHtml(activeEvent.title) + "</h3>" +
          "<p>" + escapeHtml(activeEvent.dateLabel) + " &bull; " + escapeHtml(activeEvent.location) + "</p>" +
          "</div>" +
          "<div class=\"btn-group\" style=\"margin-top:0;\">" +
          "<a href=\"events/event-detail.html?id=" + encodeURIComponent(activeEvent.id) + "\" class=\"btn btn-outline btn-sm\">&larr; Detail Kegiatan</a>" +
          "<a href=\"gallery.html\" class=\"btn btn-primary btn-sm\">Semua Galeri</a>" +
          "</div>";
        albumSection.parentNode.insertBefore(banner, albumSection);
        albumSection.style.display = "none";
      }

      if (photosEl) {
        photosEl.innerHTML = activeEvent.photos && activeEvent.photos.length
          ? "<div class=\"gallery-grid\">" + activeEvent.photos.map(function (ph) {
              return (
                "<figure class=\"gallery-item\">" +
                "<img src=\"" + escapeHtml(ph.src) + "\" alt=\"" + escapeHtml(ph.alt) + "\">" +
                "<figcaption>" +
                "<span class=\"badge badge-category\">" + escapeHtml(activeEvent.category) + "</span>" +
                "<strong>" + escapeHtml(ph.alt || activeEvent.title) + "</strong>" +
                "<span>" + escapeHtml(ph.caption || "") + "</span>" +
                "<button type=\"button\" class=\"btn btn-outline-blue btn-sm js-open-photo\" data-src=\"" + escapeHtml(ph.src) + "\" data-alt=\"" + escapeHtml(ph.alt) + "\" data-caption=\"" + escapeHtml(ph.caption || ph.alt) + "\">Tampilkan Fullscreen</button>" +
                "</figcaption></figure>"
              );
            }).join("") + "</div>"
          : "<div class=\"media-empty-card\"><p>Belum ada foto dokumentasi untuk kegiatan ini.</p></div>";
        bindPhotoButtons(photosEl);
        applyImagePlaceholders(photosEl);
      }

      if (videosEl) {
        videosEl.innerHTML = activeEvent.videos && activeEvent.videos.length
          ? "<div class=\"video-grid\">" + activeEvent.videos.map(function (vid) {
              return (
                "<article class=\"video-card\">" +
                "<div class=\"badge-row\"><span class=\"badge badge-blue\">Video</span></div>" +
                "<h4>" + escapeHtml(vid.title) + "</h4>" +
                "<video controls preload=\"metadata\" poster=\"" + escapeHtml(vid.poster || "") + "\">" +
                "<source src=\"" + escapeHtml(vid.src) + "\" type=\"video/mp4\">" +
                "Browser Anda tidak mendukung pemutaran video HTML5." +
                "</video>" +
                "<p>" + escapeHtml(vid.description || "") + "</p>" +
                "</article>"
              );
            }).join("") + "</div>"
          : "<div class=\"media-empty-card\"><p>Belum ada dokumentasi video untuk kegiatan ini.</p></div>";
      }
      return;
    }

    var categorySelect = document.getElementById("filter-gallery-category");
    var typeSelect = document.getElementById("filter-gallery-type");
    var galleryStatusCache = null;

    function withGalleryStatus(callback) {
      if (galleryStatusCache) {
        callback(galleryStatusCache);
        return;
      }
      if (!data.gallery.length) {
        galleryStatusCache = [];
        callback(galleryStatusCache);
        return;
      }
      var results = new Array(data.gallery.length);
      var pending = data.gallery.length;
      data.gallery.forEach(function (item, index) {
        function finish(exists) {
          results[index] = { item: item, exists: exists, index: index };
          pending -= 1;
          if (pending === 0) {
            galleryStatusCache = results;
            callback(results);
          }
        }
        if (item.type === "video") {
          probeVideoExists(item.src, finish);
        } else {
          probeImageExists(item.src, finish);
        }
      });
    }

    function update() {
      withGalleryStatus(function (entries) {
        var catVal = categorySelect ? categorySelect.value : "all";
        var typeVal = typeSelect ? typeSelect.value : "all";

        var photos = entries.filter(function (entry) {
          var g = entry.item;
          if (g.type !== "photo") return false;
          if (typeVal === "video") return false;
          if (catVal !== "all" && g.category !== catVal) return false;
          return true;
        }).sort(function (a, b) {
          return Number(b.exists) - Number(a.exists) || a.index - b.index;
        }).map(function (entry) { return entry.item; });

        var videos = entries.filter(function (entry) {
          var g = entry.item;
          if (g.type !== "video") return false;
          if (typeVal === "photo") return false;
          if (catVal !== "all" && g.category !== catVal) return false;
          return true;
        }).sort(function (a, b) {
          return Number(b.exists) - Number(a.exists) || a.index - b.index;
        }).map(function (entry) { return entry.item; });

        if (photosEl) {
          photosEl.innerHTML = photos.length
            ? "<div class=\"gallery-grid\">" + photos.map(function (ph) {
                return (
                  "<figure class=\"gallery-item\">" +
                  "<img src=\"" + escapeHtml(ph.src) + "\" alt=\"" + escapeHtml(ph.alt) + "\">" +
                  "<figcaption>" +
                  "<span class=\"badge badge-category\">" + escapeHtml(ph.category) + "</span>" +
                  "<strong>" + escapeHtml(ph.title) + "</strong>" +
                  "<span>" + escapeHtml(ph.caption) + "</span>" +
                  "<button type=\"button\" class=\"btn btn-outline-blue btn-sm js-open-photo\" data-src=\"" + escapeHtml(ph.src) + "\" data-alt=\"" + escapeHtml(ph.alt) + "\" data-caption=\"" + escapeHtml(ph.title + " — " + ph.caption) + "\">Tampilkan Fullscreen</button>" +
                  "</figcaption></figure>"
                );
              }).join("") + "</div>"
            : "<div class=\"media-empty-card\"><p>Tidak ada foto pada filter ini.</p></div>";
          bindPhotoButtons(photosEl);
          applyImagePlaceholders(photosEl);
        }

        if (videosEl) {
          videosEl.innerHTML = videos.length
            ? "<div class=\"video-grid\">" + videos.map(function (vid) {
                return (
                  "<article class=\"video-card\">" +
                  "<div class=\"badge-row\"><span class=\"badge badge-blue\">" + escapeHtml(vid.category) + "</span></div>" +
                  "<h4>" + escapeHtml(vid.title) + "</h4>" +
                  "<p class=\"card-meta\"><time datetime=\"" + escapeHtml(vid.date || "") + "\">" + escapeHtml(vid.date || "Dokumentasi Video") + "</time></p>" +
                  "<video controls preload=\"metadata\" poster=\"" + escapeHtml(vid.poster) + "\">" +
                  "<source src=\"" + escapeHtml(vid.src) + "\" type=\"video/mp4\">" +
                  "Browser Anda tidak mendukung pemutaran video HTML5." +
                  "</video>" +
                  "<p>" + escapeHtml(vid.caption) + "</p>" +
                  "</article>"
                );
              }).join("") + "</div>"
            : "<div class=\"media-empty-card\"><p>Tidak ada video pada filter ini.</p></div>";
        }
      });
    }

    if (albumsEl) {
      var albumEntries = new Array(data.events.length);
      var pendingAlbums = data.events.length;
      if (!pendingAlbums) {
        albumsEl.innerHTML = "";
      } else {
        data.events.forEach(function (ev, index) {
          findAvailableEventMedia(ev, function (media) {
            albumEntries[index] = { event: ev, hasMedia: Boolean(media), index: index };
            pendingAlbums -= 1;
            if (pendingAlbums === 0) {
              albumEntries.sort(function (a, b) {
                return Number(b.hasMedia) - Number(a.hasMedia) || a.index - b.index;
              });
              albumsEl.innerHTML = albumEntries.map(function (entry) {
                var ev = entry.event;
                return (
                  "<li><a href=\"gallery.html?event=" + encodeURIComponent(ev.id) + "\">" +
                  escapeHtml(ev.title) + "</a><br><small>" + ev.photos.length + " foto &bull; " + ev.videos.length + " video &bull; " +
                  escapeHtml(ev.category) + " (" + escapeHtml(String(ev.year)) + ")</small></li>"
                );
              }).join("");
            }
          });
        });
      }
    }

    if (categorySelect) categorySelect.addEventListener("change", update);
    if (typeSelect) typeSelect.addEventListener("change", update);
    update();
  }

  /* 7. Bible & Spiritual Content Page */
  function renderBiblePage() {
    if (!data) return;
    var dailyEl = document.getElementById("bible-daily-verse");
    if (dailyEl) {
      var verse = getDailyVerse();
      if (verse) {
        dailyEl.innerHTML =
          "<blockquote><p>&ldquo;" + escapeHtml(verse.text) + "&rdquo;</p>" +
          "<footer>&mdash; <cite>" + escapeHtml(verse.reference) + "</cite> &bull; Tema: " + escapeHtml(verse.theme) + "</footer></blockquote>";
      }
    }

    var themeListEl = document.getElementById("bible-theme-verses");
    var themeSelect = document.getElementById("filter-verse-theme");
    if (!themeListEl) {
      return;
    }

    var themes = [];
    data.dailyVerses.forEach(function (v) {
      if (themes.indexOf(v.theme) === -1) themes.push(v.theme);
    });

    if (themeSelect && themeSelect.options.length <= 1) {
      themes.forEach(function (t) {
        var opt = document.createElement("option");
        opt.value = t;
        opt.textContent = t;
        themeSelect.appendChild(opt);
      });
    }

    function update() {
      var selected = themeSelect ? themeSelect.value : "all";
      var filtered = data.dailyVerses.filter(function (v) {
        return selected === "all" || v.theme === selected;
      });
      themeListEl.innerHTML = "<div class=\"card-grid-2\">" + filtered.map(function (v) {
        return (
          "<article class=\"card bible-verse-card\">" +
          "<div class=\"badge-row\"><span class=\"badge badge-blue\">" + escapeHtml(v.theme) + "</span></div>" +
          "<h4>" + escapeHtml(v.reference) + "</h4>" +
          "<p>&ldquo;" + escapeHtml(v.text) + "&rdquo;</p>" +
          "</article>"
        );
      }).join("") + "</div>";
    }

    if (themeSelect) {
      themeSelect.addEventListener("change", update);
    }
    update();
  }

  /* 8. Pelayan Khusus, Perangkat Pelayanan & Pegawai/Petugas */
  function getAllServantsMap() {
    var map = {};
    if (!data || !data.servants) return map;
    var s = data.servants;
    var lists = [
      s.pelayanKhusus.pendeta || [],
      s.pelayanKhusus.penatua || [],
      s.pelayanKhusus.diaken || [],
      s.pelayanKhusus.kategorial || [],
      s.perangkatPelayanan || [],
      s.pegawaiPetugas || []
    ];
    lists.forEach(function (arr) {
      arr.forEach(function (item) {
        map[item.id] = item;
      });
    });
    return map;
  }

  function openProfileModal(person, onPhotoUpdated) {
    var modal = document.getElementById("profile-modal");
    if (!modal || !person) return;

    var isBlue = person.group === "Diaken (Syamas)" || person.group === "Pegawai & Petugas";
    var isPastor = person.group === "Pendeta";
    var headClass = isBlue ? "profile-modal-head theme-blue" : "profile-modal-head";
    var initials = person.initials || "GM";
    var photoSrc = getPersonPhotoSrc(person);
    var hasCustomPhoto = isPastor && Boolean(loadCustomProfilePhotos()[person.id]);

    modal.innerHTML =
      "<div class=\"" + headClass + "\">" +
      (isPastor
        ? "<div class=\"profile-modal-avatar\">" +
          "<span>" + escapeHtml(initials) + "</span>" +
          (photoSrc ? "<img src=\"" + escapeHtml(photoSrc) + "\" alt=\"" + escapeHtml(person.name) + "\" data-monogram=\"true\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;\">" : "") +
          "</div>"
        : "") +
      "<div>" +
      "<h3>" + escapeHtml(person.name) + "</h3>" +
      "<p>" + escapeHtml(person.role) + "</p>" +
      "</div>" +
      "</div>" +
      "<div class=\"profile-modal-body\">" +
      (isPastor
        ? "<div class=\"profile-photo-controls\">" +
          "<input type=\"file\" id=\"profile-photo-input\" accept=\"image/*\" hidden>" +
          "<button type=\"button\" class=\"btn btn-outline-blue btn-sm\" id=\"profile-photo-upload-btn\">" + (hasCustomPhoto ? "Ganti Foto Profil" : "Tambah Foto Profil") + "</button>" +
          (hasCustomPhoto ? "<button type=\"button\" class=\"btn btn-outline btn-sm\" id=\"profile-photo-remove-btn\">Hapus Foto</button>" : "") +
          "<p class=\"profile-photo-hint\">Tersimpan otomatis di browser ini.</p>" +
          "<p class=\"profile-photo-status\" id=\"profile-photo-status\" hidden></p>" +
          "</div>"
        : "") +
      "<dl class=\"profile-modal-meta\">" +
      "<div><dt>Kelompok</dt><dd>" + escapeHtml(person.group) + "</dd></div>" +
      "<div><dt>Periode / Status</dt><dd>" + escapeHtml(person.period || "-") + "</dd></div>" +
      "<div style=\"grid-column:1 / -1;\"><dt>Lingkup Pelayanan</dt><dd>" + escapeHtml(person.scope || "-") + "</dd></div>" +
      "</dl>" +
      "<p>" + escapeHtml(person.bio || "") + "</p>" +
      (person.note ? "<p class=\"profile-modal-note\">" + escapeHtml(person.note) + "</p>" : "") +
      "<div class=\"profile-modal-footer\">" +
      (person.ministryUrl ? "<a href=\"" + escapeHtml(person.ministryUrl) + "\" class=\"btn btn-outline-blue btn-sm\">" + escapeHtml(person.ministryLabel || "Halaman Pelayanan") + "</a>" : "") +
      "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"profile-modal-close\">Tutup Profil</button>" +
      "</div>" +
      "</div>";

    var avatarEl = modal.querySelector(".profile-modal-avatar");
    if (avatarEl) {
      avatarEl.style.position = "relative";
    }
    applyImagePlaceholders(modal);

    var uploadBtn = document.getElementById("profile-photo-upload-btn");
    var fileInput = document.getElementById("profile-photo-input");
    var removeBtn = document.getElementById("profile-photo-remove-btn");
    var statusEl = document.getElementById("profile-photo-status");

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener("click", function () {
        fileInput.click();
      });
      fileInput.addEventListener("change", function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = "Memproses foto...";
        }
        resizeImageToDataUrl(file, 360, function (err, dataUrl) {
          if (err || !dataUrl) {
            if (statusEl) statusEl.textContent = "Gagal memproses foto. Coba gambar lain.";
            return;
          }
          var ok = saveCustomProfilePhoto(person.id, dataUrl);
          if (!ok) {
            if (statusEl) statusEl.textContent = "Penyimpanan browser penuh. Hapus foto lama terlebih dahulu.";
            return;
          }
          if (typeof onPhotoUpdated === "function") onPhotoUpdated();
          openProfileModal(person, onPhotoUpdated);
        });
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener("click", function () {
        saveCustomProfilePhoto(person.id, null);
        if (typeof onPhotoUpdated === "function") onPhotoUpdated();
        openProfileModal(person, onPhotoUpdated);
      });
    }

    var closeBtn = document.getElementById("profile-modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        if (typeof modal.close === "function") modal.close();
        else modal.removeAttribute("open");
      });
    }

    if (!modal.open) {
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "open");
      }
    }
  }

  function setupProfileModalBackdrop() {
    var modal = document.getElementById("profile-modal");
    if (!modal) return;
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal && typeof modal.close === "function") {
        modal.close();
      }
    });
  }

  function renderServantCardHtml(person, themeBlue) {
    var isPastor = person.group === "Pendeta";
    var cardClass = isPastor ? "servant-card servant-card-featured" : "servant-card servant-card-compact";
    var photoClass = themeBlue ? "servant-photo theme-blue" : "servant-photo";
    var badgeClass = themeBlue ? "badge badge-blue" : "badge badge-category";
    var photoSrc = getPersonPhotoSrc(person);
    var photoHtml =
      "<div class=\"" + photoClass + "\">" +
        "<div class=\"servant-monogram\">" +
        "<span class=\"servant-monogram-letters\">" + escapeHtml(person.initials || "GM") + "</span>" +
        "</div>" +
        (photoSrc
          ? "<img src=\"" + escapeHtml(photoSrc) + "\" alt=\"" + escapeHtml(person.name) + "\" data-monogram=\"true\" loading=\"lazy\" decoding=\"async\">"
          : "") +
      "</div>";
    return (
      "<article class=\"" + cardClass + "\">" +
      photoHtml +
      "<div class=\"servant-body\">" +
      "<div class=\"badge-row\"><span class=\"" + badgeClass + "\">" + escapeHtml(person.group) + "</span></div>" +
      "<h4 class=\"servant-name\">" + escapeHtml(person.name) + "</h4>" +
      "<p class=\"servant-role\">" + escapeHtml(person.role) + "</p>" +
      "<p class=\"servant-description\">" + escapeHtml(person.bio || person.scope || "") + "</p>" +
      "<div class=\"servant-actions\">" +
      "<button type=\"button\" class=\"link-btn js-open-profile\" data-id=\"" + escapeHtml(person.id) + "\">Lihat Profil</button>" +
      (person.ministryUrl ? "<a href=\"" + escapeHtml(person.ministryUrl) + "\" class=\"card-meta\">Halaman &nearr;</a>" : "") +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderLeaderCardHtml(person, themeBlue) {
    return renderServantCardHtml(person, themeBlue);
  }

  function bindProfileButtons(root, map, onPhotoUpdated) {
    var btns = root.querySelectorAll(".js-open-profile");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id");
        if (map[id]) {
          openProfileModal(map[id], onPhotoUpdated);
        }
      });
    });
  }

  function renderServantsDirectory() {
    if (!data || !data.servants) return;
    var s = data.servants;
    var map = getAllServantsMap();
    var activeFilter = "all";

    function renderPreview() {
      var previewEl = document.getElementById("about-pelayan-preview");
      if (!previewEl) return;
      var highlights = []
        .concat(s.pelayanKhusus.pendeta.slice(0, 1))
        .concat(s.pelayanKhusus.penatua.slice(0, 1))
        .concat(s.pelayanKhusus.diaken.slice(0, 1))
        .concat(s.pelayanKhusus.kategorial.slice(0, 1));
      previewEl.innerHTML =
        "<div class=\"servant-grid about-servant-preview-grid\">" +
        highlights.map(function (p) {
          return renderServantCardHtml(p, p.group === "Diaken (Syamas)");
        }).join("") +
        "</div>";
      bindProfileButtons(previewEl, map, renderPreview);
      applyImagePlaceholders(previewEl);
    }
    renderPreview();

    /* Halaman penuh pelayan.html */
    var rootEl = document.getElementById("servants-directory-root");
    if (!rootEl) return;

    var tabButtons = document.querySelectorAll("#servants-filter-tabs .pill-tab");

    function renderFilter(filter) {
      activeFilter = filter || activeFilter;
      var html = "";
      var showPelayan = activeFilter === "all" || activeFilter === "pelayan-khusus";

      if (showPelayan || activeFilter === "pendeta") {
        var p = s.pelayanKhusus.pendeta[0];
        if (p) {
          html +=
            "<section class=\"tier-block\">" +
            "<div class=\"tier-heading\"><h3>1. Pendeta</h3><span class=\"tier-note\">Pelayan Khusus &bull; Penggembalaan Utama</span></div>" +
            "<div class=\"servant-grid\">" +
            renderServantCardHtml(p, false) +
            "</div>" +
            "</section>";
        }
      }

      if (showPelayan || activeFilter === "penatua") {
        html +=
          "<section class=\"tier-block\">" +
          "<div class=\"tier-heading\"><h3>2. Penatua</h3><span class=\"tier-note\">Pelayan Khusus &bull; " + s.pelayanKhusus.penatua.length + " profil</span></div>" +
          "<div class=\"servant-grid\">" +
          s.pelayanKhusus.penatua.map(function (p) { return renderServantCardHtml(p, false); }).join("") +
          "</div></section>";
      }

      if (showPelayan || activeFilter === "diaken") {
        html +=
          "<section class=\"tier-block\">" +
          "<div class=\"tier-heading\"><h3>3. Diaken (Syamas)</h3><span class=\"tier-note\">Pelayan Khusus &bull; Diakonia &amp; Kasih</span></div>" +
          "<div class=\"servant-grid\">" +
          s.pelayanKhusus.diaken.map(function (p) { return renderServantCardHtml(p, true); }).join("") +
          "</div></section>";
      }

      if (showPelayan || activeFilter === "kategorial") {
        html +=
          "<section class=\"tier-block\">" +
          "<div class=\"tier-heading\"><h3>4. Komisi Pelayanan Kategorial</h3><span class=\"tier-note\">PKB &bull; WKI &bull; Pemuda &bull; Remaja &bull; Anak</span></div>" +
          "<div class=\"servant-grid\">" +
          s.pelayanKhusus.kategorial.map(function (p) { return renderServantCardHtml(p, false); }).join("") +
          "</div></section>";
      }

      if ((activeFilter === "all" || activeFilter === "bipra") && s.kompelkaBipra) {
        html +=
          "<section class=\"tier-block\">" +
          "<div class=\"tier-heading\"><h3>Kompelka BIPRA Terpilih</h3><span class=\"tier-note\">Tahun Pelayanan " + escapeHtml(s.kompelkaBipra.period) + "</span></div>" +
          "<div class=\"card-grid-2\">" +
          s.kompelkaBipra.groups.map(function (group) {
            return (
              "<article class=\"card\">" +
              "<div class=\"badge-row\"><span class=\"badge badge-category\">" + escapeHtml(group.abbreviation) + "</span></div>" +
              "<h4>" + escapeHtml(group.name) + "</h4>" +
              "<dl class=\"info-list\">" +
              group.officers.map(function (officer) {
                return "<dt>" + escapeHtml(officer.role) + "</dt><dd>" + escapeHtml(officer.name) + "</dd>";
              }).join("") +
              "</dl>" +
              "</article>"
            );
          }).join("") +
          "</div></section>";
      }

      if (activeFilter === "all" || activeFilter === "perangkat") {
        html +=
          "<section class=\"tier-block\">" +
          "<div class=\"tier-heading\"><h3>Perangkat Pelayanan (Ketua / Pemimpin)</h3><span class=\"tier-note\">Komisi Kerja &bull; BPPJ &bull; Penasihat &bull; Panitia H2RG</span></div>" +
          "<div class=\"leader-grid\">" +
          s.perangkatPelayanan.map(function (p) { return renderLeaderCardHtml(p, false); }).join("") +
          "</div></section>";
      }

      if (activeFilter === "all" || activeFilter === "pegawai") {
        html +=
          "<section class=\"tier-block\">" +
          "<div class=\"tier-heading\"><h3>Pegawai &amp; Petugas (Pemimpin / Koordinator)</h3><span class=\"tier-note\">Kantor Gereja &bull; Kostor &bull; Kantoria &amp; Pemusik &bull; Multimedia</span></div>" +
          "<div class=\"leader-grid\">" +
          s.pegawaiPetugas.map(function (p) { return renderLeaderCardHtml(p, true); }).join("") +
          "</div></section>";
      }

      rootEl.innerHTML = html;
      bindProfileButtons(rootEl, map, function () {
        renderFilter(activeFilter);
      });
      applyImagePlaceholders(rootEl);
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabButtons.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        renderFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    renderFilter("all");
  }

  function setupHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function setupScrollReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    nodes.forEach(function (el) { observer.observe(el); });
  }

  function setupCookieBanner() {
    var banner = document.getElementById("cookie-banner");
    if (!banner) return;
    var key = "gmim_ml_cookie_pref_v1";
    try {
      if (window.localStorage.getItem(key)) return;
    } catch (e) {
      return;
    }
    var shown = false;
    function maybeShow() {
      if (shown) return;
      if (window.scrollY > 380) {
        shown = true;
        banner.hidden = false;
        window.removeEventListener("scroll", maybeShow);
      }
    }
    window.addEventListener("scroll", maybeShow, { passive: true });
    var acceptBtn = document.getElementById("cookie-accept-btn");
    var saveBtn = document.getElementById("cookie-save-btn");
    var displayPref = document.getElementById("cookie-pref-display");

    function closeWith(value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        /* ignore storage restrictions */
      }
      banner.hidden = true;
    }

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        closeWith({ essential: true, display: true, savedAt: Date.now() });
      });
    }
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        closeWith({
          essential: true,
          display: displayPref ? Boolean(displayPref.checked) : true,
          savedAt: Date.now()
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupBrandLogoFallback();
    setupMobileNav();
    setupHeaderScroll();
    setupScrollReveal();
    setupCookieBanner();
    setupPhotoDialog();
    setupProfileModalBackdrop();
    renderHome();
    renderEventsList();
    renderEventDetail();
    renderNewsList();
    renderArticleDetail();
    renderGallery();
    renderBiblePage();
    renderServantsDirectory();
    applyImagePlaceholders(document);
  });
})();
