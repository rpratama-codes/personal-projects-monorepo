(function() {
  'use strict';

  // Update copyright year
  var yearEls = document.querySelectorAll('.js-year');
  var currentYear = new Date().getFullYear();
  for (var y = 0; y < yearEls.length; y++) {
    yearEls[y].textContent = currentYear;
  }

  // Hydrate author avatar initials from data-author
  var initialEls = document.querySelectorAll('.js-avatar-initial');
  for (var a = 0; a < initialEls.length; a++) {
    var author = (initialEls[a].getAttribute('data-author') || '').trim();
    if (author) initialEls[a].textContent = author.charAt(0).toUpperCase();
  }

  // Toast helper
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function() {
      el.classList.remove('is-visible');
    }, 2400);
  }

  // 1. Dark Mode Toggle
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      var root = document.documentElement;
      var isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        try { localStorage.setItem('medium_theme_mode', 'light'); } catch (e) {}
      } else {
        root.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('medium_theme_mode', 'dark'); } catch (e) {}
      }
    });
  }

  // 2. Mobile Search Toggle
  var mobileSearchBtn = document.getElementById('mobileSearchToggle');
  var mobileSearchBar = document.getElementById('mobileSearchBar');
  var mobileSearchInput = document.getElementById('mobileSearchInput');
  if (mobileSearchBtn && mobileSearchBar) {
    mobileSearchBtn.addEventListener('click', function() {
      var open = mobileSearchBar.classList.toggle('is-open');
      mobileSearchBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && mobileSearchInput) {
        mobileSearchInput.focus();
      }
    });
  }

  // 3. Reading Progress Bar & Accurate Reading Time (Single Post)
  var articleBody = document.getElementById('articleBody');
  var readTimeEl = document.getElementById('jsReadTime');
  if (articleBody && readTimeEl) {
    var text = (articleBody.innerText || articleBody.textContent || '').trim();
    var words = text ? text.split(/\s+/).length : 0;
    var minutes = Math.max(1, Math.ceil(words / 220));
    readTimeEl.textContent = minutes + ' min read';
  }

  var progressBar = document.getElementById('readingProgress');
  if (progressBar && articleBody) {
    var updateProgress = function() {
      var rect = articleBody.getBoundingClientRect();
      var total = articleBody.offsetHeight - window.innerHeight * 0.5;
      var scrolled = -rect.top;
      var pct = total > 0 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // 4. Copy Button on Code Blocks
  if (articleBody) {
    var preBlocks = articleBody.querySelectorAll('pre');
    for (var p = 0; p < preBlocks.length; p++) {
      (function(pre) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'code-copy-btn';
        btn.textContent = 'Copy';
        btn.addEventListener('click', function() {
          var codeEl = pre.querySelector('code');
          var textToCopy = codeEl ? codeEl.textContent : pre.textContent;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy).then(function() {
              btn.textContent = 'Copied';
              setTimeout(function() { btn.textContent = 'Copy'; }, 1800);
            });
          }
        });
        pre.appendChild(btn);
      })(preBlocks[p]);
    }
  }

  // 5. Share / Copy Link & Newsletter Popup Modal
  var newsletterModal = document.getElementById('newsletterModal');
  var newsletterCloseBtn = document.getElementById('newsletterCloseBtn');
  var newsletterStatus = document.getElementById('newsletterStatus');
  var lastFocusedTrigger = null;

  function openNewsletterModal(trigger) {
    if (!newsletterModal) return;
    lastFocusedTrigger = trigger || document.activeElement;
    newsletterModal.classList.add('is-open');
    newsletterModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (newsletterStatus) {
      newsletterStatus.classList.remove('is-visible');
      newsletterStatus.textContent = '';
    }
    var emailInput = newsletterModal.querySelector('input[type="email"]');
    if (emailInput) {
      setTimeout(function() { emailInput.focus(); }, 120);
    }
  }

  function closeNewsletterModal() {
    if (!newsletterModal) return;
    newsletterModal.classList.remove('is-open');
    newsletterModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && lastFocusedTrigger.focus) {
      lastFocusedTrigger.focus();
    }
  }

  if (newsletterCloseBtn) {
    newsletterCloseBtn.addEventListener('click', closeNewsletterModal);
  }

  if (newsletterModal) {
    newsletterModal.addEventListener('click', function(ev) {
      if (ev.target === newsletterModal) {
        closeNewsletterModal();
      }
    });

    var nlForm = newsletterModal.querySelector('form.newsletter-form');
    if (nlForm) {
      nlForm.addEventListener('submit', function(ev) {
        var action = (nlForm.getAttribute('action') || '').trim();
        var emailInput = nlForm.querySelector('input[type="email"]');
        var emailVal = emailInput ? emailInput.value.trim() : '';

        if (!action || action.charAt(0) === '#' || action.indexOf('YOUR_NEWSLETTER_ENDPOINT') !== -1) {
          ev.preventDefault();
          if (newsletterStatus) {
            newsletterStatus.textContent = 'Demo mode: connect your Follow.it, Buttondown, or Mailchimp form URL in Blogger Layout \u2192 Newsletter Popup.';
            newsletterStatus.classList.add('is-visible');
          }
          return;
        }

        if (emailVal) {
          setTimeout(function() {
            nlForm.reset();
            closeNewsletterModal();
            showToast('Thanks for subscribing! Check your inbox.');
          }, 250);
        }
      });
    }
  }

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && newsletterModal && newsletterModal.classList.contains('is-open')) {
      closeNewsletterModal();
    }
  });

  document.addEventListener('click', function(ev) {
    var nlBtn = ev.target.closest ? ev.target.closest('.js-open-newsletter') : null;
    if (nlBtn) {
      ev.preventDefault();
      openNewsletterModal(nlBtn);
      return;
    }

    var shareBtn = ev.target.closest ? ev.target.closest('.js-share-btn') : null;
    if (shareBtn) {
      var shareUrl = shareBtn.getAttribute('data-url') || window.location.href;
      var shareTitle = shareBtn.getAttribute('data-title') || document.title;
      if (navigator.share) {
        navigator.share({ title: shareTitle, url: shareUrl }).catch(function() {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function() {
          showToast('Link copied to clipboard');
        });
      } else {
        showToast('Link ready to share');
      }
    }
  });

  // 6. Related Stories via Blogger JSON Feed (Single Post)
  var articleRoot = document.getElementById('articleRoot');
  var relatedSection = document.getElementById('relatedSection');
  var relatedGrid = document.getElementById('relatedGrid');
  if (articleRoot && relatedSection && relatedGrid && window.fetch) {
    var label = articleRoot.getAttribute('data-first-label');
    var currentUrl = window.location.href.split('#')[0].split('?')[0];
    var feedUrl = label
      ? '/feeds/posts/summary/-/' + encodeURIComponent(label) + '?alt=json&max-results=5'
      : '/feeds/posts/summary?alt=json&max-results=5';

    fetch(feedUrl)
      .then(function(res) { return res.ok ? res.json() : null; })
      .then(function(data) {
        if (!data || !data.feed || !data.feed.entry) return;
        var entries = data.feed.entry.filter(function(entry) {
          var alt = (entry.link || []).find(function(l) { return l.rel === 'alternate'; });
          return alt && alt.href && alt.href.split('?')[0] !== currentUrl;
        }).slice(0, 4);

        if (entries.length === 0) return;

        entries.forEach(function(entry) {
          var alt = entry.link.find(function(l) { return l.rel === 'alternate'; });
          var card = document.createElement('article');
          card.className = 'related-card';

          if (entry.media$thumbnail && entry.media$thumbnail.url) {
            var thumbUrl = entry.media$thumbnail.url.replace(/\/s72[^\/]*\//, '/w500-h312-p-k-no-nu/');
            var thumbLink = document.createElement('a');
            thumbLink.className = 'related-card-thumb';
            thumbLink.href = alt.href;
            var img = document.createElement('img');
            img.src = thumbUrl;
            img.alt = entry.title.$t;
            img.loading = 'lazy';
            thumbLink.appendChild(img);
            card.appendChild(thumbLink);
          }

          var h3 = document.createElement('h3');
          h3.className = 'related-card-title';
          var titleLink = document.createElement('a');
          titleLink.href = alt.href;
          titleLink.textContent = entry.title.$t;
          h3.appendChild(titleLink);
          card.appendChild(h3);

          var meta = document.createElement('div');
          meta.className = 'related-card-meta';
          var authorName = (entry.author && entry.author[0] && entry.author[0].name) ? entry.author[0].name.$t : '';
          var pubDate = entry.published ? new Date(entry.published.$t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
          meta.textContent = authorName && pubDate ? authorName + ' · ' + pubDate : (pubDate || authorName);
          card.appendChild(meta);

          relatedGrid.appendChild(card);
        });

        relatedSection.style.display = 'block';
      })
      .catch(function() {});
  }
})();
