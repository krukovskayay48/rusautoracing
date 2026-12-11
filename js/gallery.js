const links = document.querySelectorAll('.stills-grid a')
const dialog = document.querySelector('#photo-dialog')
const photo = document.querySelector('#large-photo')
const caption = document.querySelector('#photo-caption')

for (const link of links) {
    link.onclick = function (event) {
        if (typeof dialog.showModal !== 'function') return

        event.preventDefault()
        photo.src = link.href
        photo.alt = link.querySelector('img').alt
        caption.textContent = link.nextElementSibling.textContent
        dialog.showModal()
    }
}
