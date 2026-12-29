// Mounts the FastComments widget in Hebrew under a sample note; the selector switches the color scheme.
(function () {
    var target = document.getElementById('fastcomments-widget');
    var schemeSelect = document.getElementById('fc-scheme');
    var instance = null;

    function mount() {
        if (instance) {
            instance.destroy();
            instance = null;
            target.innerHTML = '';
        }
        var dark = schemeSelect.value === 'dark';
        document.body.classList.toggle('fc-dark', dark);
        instance = window.FastCommentsUI(target, {
            tenantId: 'L177BUDVvSe', // WinrickLabs
            urlId: 'hebrew-garden-unfinished-notes',
            url: 'https://fastcomments.com/tmp_demos/hebrew-garden/',
            locale: 'he', // exact id: only 'he' turns on right-to-left layout
            hasDarkBackground: dark
        });
    }

    function boot() {
        if (window.FastCommentsUI) {
            mount();
        } else {
            setTimeout(boot, 50);
        }
    }
    boot();

    schemeSelect.addEventListener('change', mount);
})();
