// Mounts the FastComments widget where hothardware.com loads OpenWeb's conversation module. A random reader is
// logged in through simple SSO on each page load (the way a HotHardware account holder would be); the header
// LOG IN link switches reader, and the demo strip can drop to the anonymous flow.
(function () {
    var TENANT_ID = 'L177BUDVvSe'; // WinrickLabs
    var URL_ID = 'hothardware-2_3639'; // data-post-id of OpenWeb's conversation module on the live article
    var PAGE_URL = 'https://fastcomments.com/tmp_demos/hothardware/';
    var AVATAR_BASE = PAGE_URL + 'assets/avatars/';

    // Readers HotHardware's own login would hand us: email/username/avatar come from the publisher's session.
    var PERSONAS = [
        { username: 'VoodooFanatic99', email: 'voodoofanatic99@example.com', avatar: 'voodoofanatic99.svg' },
        { username: 'tdx_mark', email: 'tdx.mark@example.com', avatar: 'tdx_mark.svg' },
        { username: 'glide_or_die', email: 'glide.or.die@example.com', avatar: 'glide_or_die.svg' },
        { username: 'Chris_P', email: 'chris.p@example.com', avatar: 'chris_p.svg' },
        { username: 'retroPCguy', email: 'retropcguy@example.com', avatar: 'retropcguy.svg' },
        { username: 'LanPartyLarry', email: 'lanpartylarry@example.com', avatar: 'lanpartylarry.svg' },
        { username: 'Sam_Hwang', email: 'sam.hwang@example.com', avatar: 'sam_hwang.svg' },
        { username: 'Maria_K', email: 'maria.k@example.com', avatar: 'maria_k.svg' }
    ];

    window.FastCommentsBulkCountConfig = { tenantId: TENANT_ID };

    var target = document.getElementById('fastcomments-widget');
    var readerSelect = document.getElementById('fc-reader');
    var login = document.getElementById('hh-login');
    var loginAvatar = login.querySelector('img');
    var loginLabel = login.querySelector('span');
    var instance = null;
    var personaIndex = Math.floor(Math.random() * PERSONAS.length);

    function currentPersona() {
        return readerSelect.value === 'sso' ? PERSONAS[personaIndex] : null;
    }

    function renderHeader() {
        var persona = currentPersona();
        if (persona) {
            loginAvatar.src = AVATAR_BASE + persona.avatar;
            loginAvatar.hidden = false;
            loginLabel.textContent = persona.username.toUpperCase();
            login.title = 'Switch to another reader';
        } else {
            loginAvatar.hidden = true;
            loginAvatar.removeAttribute('src');
            loginLabel.textContent = 'LOG IN';
            login.title = 'Log in as a reader';
        }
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
            locale: 'en_us'
        };
        if (persona) {
            config.simpleSSO = {
                username: persona.username,
                email: persona.email,
                avatarSrc: AVATAR_BASE + persona.avatar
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

    login.addEventListener('click', function (e) {
        e.preventDefault();
        if (readerSelect.value === 'sso') {
            personaIndex = (personaIndex + 1) % PERSONAS.length;
        } else {
            readerSelect.value = 'sso';
        }
        mount();
    });

    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('a, button');
        if (!el) return;
        if (el.classList.contains('js-comments-link')) {
            e.preventDefault();
            document.getElementById('comments').scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (el.tagName === 'A' && el.getAttribute('href') === '#') {
            // Copied nav and share links go nowhere; keep the page in place during a walkthrough.
            e.preventDefault();
        }
    });
})();
