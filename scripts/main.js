// 北海道道立高等学校入学者選抜サイト - メインスクリプト

// DOMContentLoaded イベント
document.addEventListener('DOMContentLoaded', function () {
    // モバイルメニューの初期化
    initMobileMenu();

    // タブ機能の初期化
    initTabs();

    // スムーズスクロールの初期化
    initSmoothScroll();

    // アコーディオンの初期化（もしある場合）
    initAccordion();
});

// モバイルメニューの初期化
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const nav = document.querySelector('.nav');

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            nav.classList.toggle('active');

            // アイコンの変更
            if (nav.classList.contains('active')) {
                toggle.textContent = '✕';
            } else {
                toggle.textContent = '☰';
            }
        });

        // メニュー項目をクリックしたら閉じる
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                nav.classList.remove('active');
                toggle.textContent = '☰';
            });
        });
    }
}

// タブ機能の初期化
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab');

    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetId = this.getAttribute('data-tab');

            // 全てのタブボタンとコンテンツから active クラスを削除
            document.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
            });
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });

            // クリックされたタブと対応するコンテンツに active クラスを追加
            this.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// スムーズスクロールの初期化
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // ハッシュのみの場合（#のみ）はデフォルト動作
            if (href === '#') return;

            e.preventDefault();

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// アコーディオンの初期化
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const content = this.nextElementSibling;
            const isActive = this.classList.contains('active');

            // 全てのアコーディオンを閉じる
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
            });
            document.querySelectorAll('.accordion-content').forEach(c => {
                c.style.maxHeight = null;
            });

            // クリックされたアコーディオンを開く（まだ開いていない場合）
            if (!isActive) {
                this.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

// ページの読み込み時にアクティブなナビゲーションリンクを設定
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ページ読み込み時に実行
setActiveNavLink();

// 検索機能（将来的に追加する場合）
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

    if (searchInput && searchButton) {
        searchButton.addEventListener('click', function () {
            performSearch(searchInput.value);
        });

        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }
}

function performSearch(query) {
    if (!query.trim()) return;

    // ここに検索ロジックを実装
    console.log('検索クエリ:', query);

    // 例: ページ内のテキストをハイライト
    const content = document.querySelector('main');
    if (content) {
        const text = content.textContent;
        if (text.includes(query)) {
            alert(`"${query}" が見つかりました`);
        } else {
            alert(`"${query}" は見つかりませんでした`);
        }
    }
}

// スクロールに応じたアニメーション（オプション）
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });

    // アニメーション対象の要素を監視
    document.querySelectorAll('.card, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// 必要に応じて初期化
// initScrollAnimations();
