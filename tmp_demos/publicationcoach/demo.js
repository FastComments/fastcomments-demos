// Mounts the FastComments widget where publicationcoach.com loads Disqus. The default reader is anonymous (no signup),
// which matches how the site lets guests comment today; the demo strip can switch to a reader logged in through
// WordPress SSO instead.
(function () {
    var TENANT_ID = 'L177BUDVvSe'; // WinrickLabs
    var URL_ID = 'publicationcoach-writing-in-december';
    var PAGE_URL = 'https://fastcomments.com/tmp_demos/publicationcoach/';
    var AVATAR_BASE = PAGE_URL + 'assets/avatars/';

    // Readers a WordPress login would hand us: username/email/avatar come from the WP user.
    var PERSONAS = [
        { username: 'MorningPages', email: 'morningpages@example.com', avatar: 'morningpages.svg' },
        { username: 'DraftNumberNine', email: 'draftnumbernine@example.com', avatar: 'draftnumbernine.svg' },
        { username: 'ThesisInProgress', email: 'thesisinprogress@example.com', avatar: 'thesisinprogress.svg' },
        { username: 'CommaChaser', email: 'commachaser@example.com', avatar: 'commachaser.svg' }
    ];

    var target = document.getElementById('fastcomments-widget');
    var readerSelect = document.getElementById('fc-reader');
    var instance = null;
    var personaIndex = Math.floor(Math.random() * PERSONAS.length);

    function mount() {
        if (instance) {
            instance.destroy();
            instance = null;
            target.innerHTML = '';
        }
        var config = {
            tenantId: TENANT_ID,
            urlId: URL_ID,
            url: PAGE_URL,
            locale: 'en_us'
        };
        if (readerSelect.value !== 'sso') {
            // Guests can post with just a name, like the site allows on Disqus today.
            config.allowAnon = true;
            config.disableEmailInputs = true;
        }
        if (readerSelect.value === 'sso') {
            var persona = PERSONAS[personaIndex];
            config.simpleSSO = {
                username: persona.username,
                email: persona.email,
                avatarSrc: AVATAR_BASE + persona.avatar
            };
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

    readerSelect.addEventListener('change', function () {
        if (readerSelect.value === 'sso') {
            personaIndex = (personaIndex + 1) % PERSONAS.length;
        }
        mount();
    });

    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('a');
        if (el && el.getAttribute('href') === '#') {
            // Copied share and menu links go nowhere; keep the page in place during a walkthrough.
            e.preventDefault();
        }
    });
})();
