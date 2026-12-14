// Mounts the FastComments widget in Hebrew on the sandbox article page. The default reader is a guest (name only);
// the demo strip can switch to a reader logged in through the site's own accounts (SSO) and to a dark color scheme.
(function () {
    var TENANT_ID = 'L177BUDVvSe'; // WinrickLabs
    var URL_ID = 'israelhayom-salmon-one-pan';
    var PAGE_URL = 'https://fastcomments.com/tmp_demos/israelhayom/';
    var AVATAR_BASE = PAGE_URL + 'assets/avatars/';

    // Readers the site's login would hand us: username/email/avatar come from the site's own user record.
    var PERSONAS = [
        { username: 'נועה מרמת גן', email: 'noa.reader@example.com', avatar: 'noa.svg' },
        { username: 'יואב כהן', email: 'yoav.reader@example.com', avatar: 'yoav.svg' },
        { username: 'תמר לוי', email: 'tamar.reader@example.com', avatar: 'tamar.svg' },
        { username: 'אורי ש.', email: 'uri.reader@example.com', avatar: 'uri.svg' }
    ];

    var target = document.getElementById('fastcomments-widget');
    var readerSelect = document.getElementById('fc-reader');
    var schemeSelect = document.getElementById('fc-scheme');
    var instance = null;
    var personaIndex = Math.floor(Math.random() * PERSONAS.length);

    function mount() {
        if (instance) {
            instance.destroy();
            instance = null;
            target.innerHTML = '';
        }
        var dark = schemeSelect.value === 'dark';
        document.body.classList.toggle('fc-dark', dark);
        var config = {
            tenantId: TENANT_ID,
            urlId: URL_ID,
            url: PAGE_URL,
            locale: 'he', // exact id: only 'he' turns on right-to-left layout
            hasDarkBackground: dark
        };
        if (readerSelect.value === 'sso') {
            var persona = PERSONAS[personaIndex];
            config.simpleSSO = {
                username: persona.username,
                email: persona.email,
                avatarSrc: AVATAR_BASE + persona.avatar
            };
        } else {
            // Guests post with a name only.
            config.allowAnon = true;
            config.disableEmailInputs = true;
        }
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

    function bootCount() {
        if (window.FastCommentsCommentCount) {
            window.FastCommentsCommentCount(document.getElementById('fc-count'), {
                tenantId: TENANT_ID,
                urlId: URL_ID,
                numberOnly: true,
                isLive: true
            });
        } else {
            setTimeout(bootCount, 50);
        }
    }
    bootCount();

    readerSelect.addEventListener('change', function () {
        if (readerSelect.value === 'sso') {
            personaIndex = (personaIndex + 1) % PERSONAS.length;
        }
        mount();
    });
    schemeSelect.addEventListener('change', mount);

    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('a');
        if (el && el.getAttribute('href') === '#') {
            // Section links go nowhere; keep the page in place during a walkthrough.
            e.preventDefault();
        }
    });
})();
