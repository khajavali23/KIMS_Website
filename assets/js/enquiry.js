/* Connects the website forms to Formspree using its official library (@formspree/ajax). */
window.formspree = window.formspree || function () {
    (window.formspree.q = window.formspree.q || []).push(arguments);
};

document.querySelectorAll('form[data-enquiry]').forEach(function (form) {
    var button = form.querySelector('[data-fs-submit-btn]');

    window.formspree('initForm', {
        formElement: form,
        formId: form.getAttribute('action').split('/').pop(), // each form has its own Formspree inbox
        data: {
            // Email subject, e.g. "Website Enquiry - Fee Structure"
            _subject: function () {
                var choice = form.querySelector('select');
                return form.dataset.enquiry + (choice && choice.value ? ' - ' + choice.value : '');
            }
        },
        onSuccess: function () {
            form.reset();
            // A normal link click, so the KIMS page animation plays too
            var link = document.createElement('a');
            link.href = 'thank-you.html';
            document.body.appendChild(link);
            link.click();
        },
        // Own versions, because the library's default removes the button icon
        disable: function () { button.disabled = true; form.setAttribute('aria-busy', 'true'); },
        enable: function () { button.disabled = false; form.removeAttribute('aria-busy'); }
    });
});
