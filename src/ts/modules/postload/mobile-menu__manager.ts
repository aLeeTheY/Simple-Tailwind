export function initMobileMenuManager() {
    const mobile_menu_close_btn = document.getElementById('mobile-menu-close-btn')
    if (!mobile_menu_close_btn) {
        return
    }

    mobile_menu_close_btn.addEventListener('click', (event) => {
        /* * отменяем дефолтное поведение ссылки */
        event.preventDefault()

        /* * двигаем указатель истории назад */
        history.back()
    })
}
