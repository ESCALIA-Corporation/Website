
(function () {
    var html = document.documentElement;
    var theme = 'light';
    try {
        theme = localStorage.getItem('theme') || theme;
    } catch (e) {}
    html.setAttribute('data-theme', theme);

    html.classList.add('no-transition');
    window.addEventListener('load', function () {
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                html.classList.remove('no-transition');
            });
        });
    });
})();