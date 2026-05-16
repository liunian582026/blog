(function () {
  'use strict';

  const pages = {
    home: document.getElementById('page-home'),
    post: document.getElementById('page-post'),
    about: document.getElementById('page-about'),
  };

  const postGrid = document.getElementById('postGrid');
  const postArticle = document.getElementById('postArticle');
  const searchInput = document.getElementById('searchInput');
  const backBtn = document.getElementById('backBtn');
  const themeToggle = document.getElementById('themeToggle');
  const emptyState = document.getElementById('emptyState');
  const navLinks = document.querySelectorAll('.nav-link');
  const logo = document.querySelector('.logo');

  let currentPostId = null;

  // ========== Theme ==========
  function initTheme() {
    const saved = localStorage.getItem('blog-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙';
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('blog-theme', next);
    themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  }

  themeToggle.addEventListener('click', toggleTheme);

  // ========== Navigation ==========
  function navigateTo(page, data) {
    Object.keys(pages).forEach(function (key) {
      pages[key].classList.add('hidden');
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.dataset.nav === page) {
        link.classList.add('active');
      }
    });

    pages[page].classList.remove('hidden');

    if (page === 'home') {
      currentPostId = null;
      renderPostCards(blogPosts);
      searchInput.value = '';
      emptyState.classList.add('hidden');
      postGrid.classList.remove('hidden');
      window.scrollTo({ top: 0 });
    }

    if (page === 'post' && data) {
      currentPostId = data.id;
      renderPost(data);
      window.scrollTo({ top: 0 });
    }

    if (page === 'about') {
      currentPostId = null;
      window.scrollTo({ top: 0 });
    }
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var page = this.dataset.nav;
      if (page === 'home') {
        navigateTo('home');
      } else if (page === 'about') {
        navigateTo('about');
      }
    });
  });

  logo.addEventListener('click', function (e) {
    e.preventDefault();
    navigateTo('home');
  });

  backBtn.addEventListener('click', function () {
    navigateTo('home');
  });

  // ========== Post Cards ==========
  function renderPostCards(posts) {
    if (posts.length === 0) {
      postGrid.innerHTML = '';
      postGrid.classList.add('hidden');
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    postGrid.classList.remove('hidden');

    postGrid.innerHTML = posts.map(function (post) {
      return (
        '<article class="post-card" data-id="' +
        post.id +
        '">' +
        '<span class="post-card-category">' +
        escapeHtml(post.category) +
        '</span>' +
        '<h2 class="post-card-title">' +
        escapeHtml(post.title) +
        '</h2>' +
        '<div class="post-card-meta">' +
        '<span>' +
        escapeHtml(post.date) +
        '</span>' +
        '</div>' +
        '<p class="post-card-excerpt">' +
        escapeHtml(post.excerpt) +
        '</p>' +
        '</article>'
      );
    }).join('');

    postGrid.querySelectorAll('.post-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var id = parseInt(this.dataset.id, 10);
        var post = blogPosts.find(function (p) { return p.id === id; });
        if (post) {
          navigateTo('post', post);
        }
      });
    });
  }

  // ========== Single Post ==========
  function renderPost(post) {
    postArticle.innerHTML =
      '<h1>' +
      escapeHtml(post.title) +
      '</h1>' +
      '<div class="post-meta">' +
      '<span class="post-card-category">' +
      escapeHtml(post.category) +
      '</span>' +
      ' &middot; ' +
      escapeHtml(post.date) +
      '</div>' +
      '<div class="post-body">' +
      post.body +
      '</div>';
  }

  // ========== Search ==========
  var searchTimer;
  searchInput.addEventListener('input', function () {
    clearTimeout(searchTimer);
    var query = this.value.trim().toLowerCase();
    searchTimer = setTimeout(function () {
      if (!query) {
        renderPostCards(blogPosts);
        return;
      }
      var filtered = blogPosts.filter(function (post) {
        return (
          post.title.toLowerCase().indexOf(query) !== -1 ||
          post.excerpt.toLowerCase().indexOf(query) !== -1 ||
          post.category.toLowerCase().indexOf(query) !== -1
        );
      });
      renderPostCards(filtered);
    }, 200);
  });

  // ========== Helpers ==========
  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // ========== Init ==========
  initTheme();
  navigateTo('home');
})();
