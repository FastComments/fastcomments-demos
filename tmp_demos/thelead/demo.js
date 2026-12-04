// Mounts the FastComments widget where theleadsm.com loads Disqus. The default reader is anonymous (no signup),
// which is how The Lead's readers would comment; the demo strip can switch to a reader logged in through
// WordPress SSO instead.
(function () {
    var TENANT_ID = 'L177BUDVvSe'; // WinrickLabs
    var URL_ID = 'thelead-four-nfl-teams-could-get-new-uniforms-in-2025';
    var PAGE_URL = 'https://fastcomments.com/tmp_demos/thelead/';
    var AVATAR_BASE = PAGE_URL + 'assets/avatars/';

    // Readers a WordPress login would hand us: username/email/avatar come from the WP user.
    var PERSONAS = [
        { username: 'PatsNation', email: 'patsnation@example.com', avatar: 'patsnation.svg' },
        { username: 'HawksTillIDie', email: 'hawkstillidie@example.com', avatar: 'hawkstillidie.svg' },
        { username: 'WhoDatKelly', email: 'whodatkelly@example.com', avatar: 'whodatkelly.svg' },
        { username: 'CommandersCam', email: 'commanderscam@example.com', avatar: 'commanderscam.svg' }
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
            // Copied share and social links go nowhere; keep the page in place during a walkthrough.
            e.preventDefault();
        }
    });
})();
