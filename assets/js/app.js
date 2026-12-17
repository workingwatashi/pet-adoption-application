// Paws & Homes interactions: theme memory, friendly live validation, and jQuery helpers.
$(function () {
    const $form = $('#application-form');
    const $themeButton = $('#theme-toggle');
    const $reason = $('#reason');
    let attemptedSubmit = false;

    // Apply saved theme on each PHP page load so it survives form submission.
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem('paws-homes-theme') || 'light'; } catch (error) { /* Storage can be disabled. */ }
    function applyTheme(theme) {
        const dark = theme === 'dark';
        document.documentElement.classList.toggle('dark-mode', dark);
        $themeButton.attr('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        $themeButton.find('.theme-icon').text(dark ? '☀' : '☾');
        $themeButton.find('.theme-label').text(dark ? 'Light' : 'Dark');
    }
    applyTheme(savedTheme);
    $themeButton.on('click', function (event) {
        const next = document.documentElement.classList.contains('dark-mode') ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('paws-homes-theme', next); } catch (error) { /* Theme still changes for this page. */ }
        $(this).addClass('clicked');
        window.setTimeout(() => $(this).removeClass('clicked'), 500);

    });

    // Add a small press ripple to action buttons.
    function addRipple(element, event) {
        const $element = $(element);
        const offset = $element.offset();
        const size = Math.max($element.outerWidth(), $element.outerHeight());
        const $ripple = $('<span class="ripple" aria-hidden="true"></span>').css({
            width: size, height: size,
            left: (event && event.clientX ? event.clientX + window.scrollX - offset.left : $element.outerWidth() / 2) - size / 2,
            top: (event && event.clientY ? event.clientY + window.scrollY - offset.top : $element.outerHeight() / 2) - size / 2
        });
        $element.append($ripple);
        window.setTimeout(() => $ripple.remove(), 650);
    }
    $('.button, .theme-toggle').on('click', function (event) { addRipple(this, event); });

    // Keep the daily-at-home slider value visible as it moves.
    $('#hours_home').on('input change', function () {
        $('#hours-value').text(this.value);
        if (attemptedSubmit || $(this).data('touched')) validateField(this);
    });

    // Keep the reason counter current and cap the visible count at the field limit.
    function updateReasonCount() {
        const length = ($reason.val() || '').length;
        $('#char-count').text(length + ' / 500');
        if (attemptedSubmit || $reason.data('touched')) validateField($reason[0]);
    }
    $reason.on('input', updateReasonCount);
    updateReasonCount();

    function showError(name, message) {
        const $error = $('#' + name + '-error');
        const $fields = $form.find('[name="' + name + '"]');
        $error.text(message);
        $fields.toggleClass('invalid-field', Boolean(message)).attr('aria-invalid', message ? 'true' : 'false');
        if (name === 'pet_preference') $form.find('.pet-option-card').toggleClass('invalid-field', Boolean(message));
        if (name === 'application_type') $form.find('.choice-pill span').toggleClass('invalid-field', Boolean(message));
        if (message) {
            const $animate = name === 'pet_preference' ? $form.find('.pet-option-card').first() : (name === 'application_type' ? $form.find('.choice-pill span').first() : $fields.first());
            $animate.removeClass('shake');
            void $animate[0].offsetWidth;
            $animate.addClass('shake');
        }
    }

    function validateField(field) {
        const name = field.name;
        let message = '';
        const value = String($(field).val() || '').trim();
        if (name === 'full_name' && !value) message = 'Please tell us your name.';
        if (name === 'email') {
            const validFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            if (!validFormat || !/@gmail\.com$/i.test(value)) message = 'Please enter a valid @gmail.com address.';
        }
        if (name === 'phone') {
            const digits = value.replace(/[\s-]/g, '');
            if (!/^\d{10}$/.test(digits)) message = 'Enter a 10-digit phone number (spaces and dashes are okay).';
        }
        if (name === 'city' && !value) message = 'Please enter your city or location.';
        if (['application_type', 'pet_preference'].includes(name) && !$form.find('[name="' + name + '"]:checked').length) message = 'Please choose an option to continue.';
        if (name === 'preferred_age' && !value) message = 'Please choose an age group.';
        if (name === 'home_type' && !value) message = 'Please choose your home type.';
        if (name === 'experience' && !value) message = 'Please choose your experience level.';
        if (name === 'hours_home' && (value === '' || Number(value) < 0 || Number(value) > 12)) message = 'Choose between 0 and 12 hours.';
        if (name === 'reason' && value.length < 20) message = 'Please write at least 20 characters.';
        showError(name, message);
        return !message;
    }

    // Validate politely on blur, then keep checking as a touched field is corrected.
    $form.find('input:not([type=radio]), select, textarea').on('blur', function () {
        $(this).data('touched', true);
        validateField(this);
    }).on('input change', function () {
        if ($(this).data('touched') || attemptedSubmit) validateField(this);
    });
    $form.find('input[type=radio]').on('change', function () {
        validateField(this);
        if (this.name === 'application_type') showError('application_type', '');
        if (this.name === 'pet_preference') showError('pet_preference', '');
    });

    $form.on('submit', function (event) {
        attemptedSubmit = true;
        let valid = true;
        const firstByName = {};
        $form.find('input:not([type=radio]), select, textarea').each(function () { firstByName[this.name] = this; });
        $form.find('input[type=radio]').each(function () { firstByName[this.name] = this; });
        $.each(firstByName, function (name, field) {
            if (!validateField(field)) valid = false;
        });
        if (!valid) {
            event.preventDefault();
            const $firstInvalid = $form.find('.invalid-field').first();
            if ($firstInvalid.length) {
                $firstInvalid[0].focus({ preventScroll: true });
                $firstInvalid[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        event.preventDefault();

        $form.find('.form-section, .form-end').stop(true, true).fadeOut(180);
        $('#loading-state').addClass('visible');
        window.setTimeout(function () { $form[0].submit(); }, 750);
    });
});






