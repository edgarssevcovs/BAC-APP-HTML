window.addEventListener('load', () => {

    const langPopup = document.querySelector('.language-popup');
    const popupOverlay = document.querySelector('.popup-overlay');
    const callPopup = document.querySelector('.contacts-popup');

    const openLanguagePopup = () => {
        langPopup.classList.add('is-open');
        popupOverlay.classList.add('is-open');
    };

    const closeLangaugePopup = () => {
        langPopup.classList.remove('is-open');
        popupOverlay.classList.remove('is-open');
    };

    const openCallPopup = () => {
        callPopup.classList.add('is-open');
        popupOverlay.classList.add('is-open');
    }

    const closeCallPopup = () => {
        callPopup.classList.remove('is-open');
        popupOverlay.classList.remove('is-open');
    };

    document.querySelector('.language-switcher').addEventListener('click', openLanguagePopup);
    document.querySelector('.popup-overlay').addEventListener('click', closeLangaugePopup);
    document.querySelector('.language-popup-close').addEventListener('click', closeLangaugePopup);

    const openCallPopupBtn = document.querySelector('.open-call-popup');
    if (openCallPopupBtn) {
        openCallPopupBtn.addEventListener('click', openCallPopup);
    }
    
    const contactsPopup = document.querySelector('.contacts-popup');
    if (contactsPopup) {
        contactsPopup.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeCallPopup();
        });
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');
        if (!btn) return;

        document.querySelectorAll('.action-btn-active').forEach((el) => {
        el.classList.remove('action-btn-active');
        });

        btn.classList.add('action-btn-active');
    });

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.page-tab');
        if (!btn) return;

        document.querySelectorAll('.tab-active').forEach((el) => {
        el.classList.remove('tab-active');
        });

        btn.classList.add('tab-active');
    });

    document.querySelectorAll('.faq-item').forEach((item) => {
        item.addEventListener('click', () => {
            const wasOpen = item.classList.contains('faq-opened');

            document
                .querySelectorAll('.faq-opened')
                .forEach((el) => el.classList.remove('faq-opened'));

            if (!wasOpen) item.classList.add('faq-opened');
        });
    });

});