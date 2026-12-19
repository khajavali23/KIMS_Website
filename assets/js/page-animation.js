/* KIMS emblem screen: full version when the homepage is first opened,
   short emblem flip when moving from one page to another. */
(function () {
    var root = document.documentElement;
    if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function get(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } }
    function set(key, value) {
        try { value === null ? sessionStorage.removeItem(key) : sessionStorage.setItem(key, value); return true; }
        catch (e) { return false; }
    }

    var isHome = /(^|\/)(index\.html)?$/.test(location.pathname);
    if (get('kimsPageChange')) {
        set('kimsPageChange', null);
        root.classList.add('page-enter');
    } else if (isHome && !get('kimsIntro')) {
        if (set('kimsIntro', '1')) root.classList.add('intro');
    }

    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var link = e.target.closest && e.target.closest('a[href]');
        if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
        var url = new URL(link.href, location.href);
        if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
        if (url.pathname === location.pathname && url.search === location.search) return;
        if (!/(\/|\.html)$/.test(url.pathname)) return;

        e.preventDefault();
        if (root.classList.contains('page-leave')) return;
        set('kimsPageChange', '1');
        set('kimsIntro', '1');
        root.classList.remove('intro', 'page-enter');
        root.classList.add('page-leave');
        setTimeout(function () { location.href = url.href; }, 460);
        // If the next page cannot open, uncover this one again
        setTimeout(function () { root.classList.remove('page-leave'); set('kimsPageChange', null); }, 8000);
    });

    // Back and Forward can restore a page exactly as it was left
    window.addEventListener('pageshow', function (e) {
        if (e.persisted) { root.classList.remove('page-leave', 'page-enter', 'intro'); set('kimsPageChange', null); }
    });
})();
