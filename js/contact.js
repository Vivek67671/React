/* Builds the email link at runtime so the address is not present as plain text in the page source. */
(() => {
    const u = ['vivek', '2601'].join('');
    const d = ['hotmail', 'com'].join('.');
    document.querySelectorAll('a[data-mail]').forEach(a => {
        a.href = 'mailto:' + u + '@' + d + '?subject=' + encodeURIComponent("Let's talk about a role");
    });
})();
