// Mounts FastComments where newbooksnetwork.com loads Disqus. Visitors start as guests; the Login button or the demo
// strip signs in a made-up listener through simple SSO, the way NBN's listener login would. The header language menu
// switches the widget between English and Spanish.
(function () {
    var TENANT_ID = 'L177BUDVvSe'; // WinrickLabs
    var URL_ID = 'nbn-599cdc25-89d7-4871-8bf1-15986ad4f640'; // Disqus page.identifier on the live episode
    var PAGE_URL = 'https://fastcomments.com/tmp_demos/newbooksnetwork/';
    var AVATAR_BASE = PAGE_URL + 'assets/avatars/';

    // The widget renders in an iframe, so the site's type reaches it through customCSS.
    var CUSTOM_CSS =
        "@import url('https://use.typekit.net/eka8rgx.css');" +
        "body,.fast-comments,textarea,input,button{font-family:proxima-nova,Arial,sans-serif}";

    var PERSONAS = [
        { id: 'nbn-demo-miriam', username: 'Miriam Osei', email: 'miriam.osei@example.com', avatar: 'miriam.svg' },
        { id: 'nbn-demo-tobias', username: 'Tobias Lindqvist', email: 'tobias.lindqvist@example.com', avatar: 'tobias.svg' },
        { id: 'nbn-demo-anjali', username: 'Anjali Raman', email: 'anjali.raman@example.com', avatar: 'anjali.svg' },
        { id: 'nbn-demo-walt', username: 'Walt Brenner', email: 'walt.brenner@example.com', avatar: 'walt.svg' }
    ];

    var target = document.getElementById('fastcomments-widget');
    var readerSelect = document.getElementById('fc-reader');
    var logins = document.querySelectorAll('.nbn-login');
    var instance = null;
    var locale = 'en_us';
    var personaIndex = Math.floor(Math.random() * PERSONAS.length);

    function currentPersona() {
        return readerSelect.value === 'sso' ? PERSONAS[personaIndex] : null;
    }

    function renderHeader() {
        var persona = currentPersona();
        logins.forEach(function (login) {
            login.querySelector('span').textContent = persona ? persona.username.split(' ')[0] : 'Login';
            login.title = persona ? 'Switch to another listener' : 'Sign in as a listener';
        });
    }

    function mount() {
        if (instance) {
            instance.destroy();
            instance = null;
            target.innerHTML = '';
        }
        var persona = currentPersona();
        var config = {
            tenantId: TENANT_ID,
            urlId: URL_ID,
            url: PAGE_URL,
            pageTitle: 'The Great Atom Debate with Paul Halpern',
            locale: locale,
            customCSS: CUSTOM_CSS
        };
        if (persona) {
            config.simpleSSO = {
                id: persona.id,
                username: persona.username,
                email: persona.email,
                avatar: AVATAR_BASE + persona.avatar
            };
        }
        renderHeader();
        instance = window.FastCommentsUI(target, config);
    }

    function boot() {
        if (window.FastCommentsUI) {
            mount();
        } else {
            setTimeout(boot, 50);
        }
    }
    boot();

    readerSelect.addEventListener('change', mount);

    function login() {
        if (readerSelect.value === 'sso') {
            personaIndex = (personaIndex + 1) % PERSONAS.length;
        } else {
            readerSelect.value = 'sso';
        }
        mount();
    }

    function setLocale(next) {
        locale = next;
        document.querySelectorAll('.c-language-toggle .text-xs').forEach(function (label) {
            label.textContent = next === 'es_es' ? 'ESP' : 'ENG';
        });
        mount();
    }

    function scrollCarousel(button) {
        var track = button.closest('.c-carousel').querySelector('.glide__track');
        var direction = button.classList.contains('c-glide-arrows__button--next') ? 1 : -1;
        track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
    }

    document.addEventListener('click', function (e) {
        var toggle = e.target.closest('.js-toggle');
        document.querySelectorAll('.js-toggle.this-is-active').forEach(function (open) {
            if (open !== toggle && !(open.nextElementSibling && open.nextElementSibling.contains(e.target))) {
                open.classList.remove('this-is-active');
            }
        });
        if (toggle) {
            toggle.classList.toggle('this-is-active');
        }
        var link = e.target.closest('a');
        if (!link) return;
        if (link.getAttribute('href') === '#') {
            // Copied links go nowhere; keep the page in place during a walkthrough.
            e.preventDefault();
        }
        if (link.classList.contains('nbn-login')) {
            login();
        } else if (link.hasAttribute('data-locale')) {
            setLocale(link.getAttribute('data-locale'));
        } else if (link.classList.contains('c-glide-arrows__button')) {
            scrollCarousel(link);
        } else if (link.classList.contains('o-copy-link')) {
            navigator.clipboard.writeText(PAGE_URL);
        }
    });
})();
