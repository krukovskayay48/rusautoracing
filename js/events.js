const mapElement = document.querySelector('#track-view')
mapElement.hidden = false
const bounds = [[0, 0], [720, 1280]]
const trackView = L.map(mapElement, {
    crs: L.CRS.Simple,
    minZoom: -3,
    maxZoom: 2,
    scrollWheelZoom: false,
    maxBounds: bounds
})

L.imageOverlay('media/track.jpg', bounds, {
    alt: 'Кадр из реконструкции прямого участка трассы Бикерниеки'
}).addTo(trackView)
trackView.fitBounds(bounds)

const form = document.querySelector('#feedback')
const status = document.querySelector('#feedback-status')
const storageKey = 'autogonki-feedback'

try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (saved) {
        form.elements.visitor.value = saved.visitor
        form.elements.topic.value = saved.topic
        form.elements.message.value = saved.message
        status.textContent = 'Черновик восстановлен.'
    }
} catch {
    status.textContent = 'В этом браузере черновик может быть недоступен.'
}

form.onsubmit = function (event) {
    event.preventDefault()
    const draft = {
        visitor: form.elements.visitor.value,
        topic: form.elements.topic.value,
        message: form.elements.message.value
    }

    try {
        localStorage.setItem(storageKey, JSON.stringify(draft))
        status.textContent = 'Черновик сохранён в этом браузере.'
    } catch {
        status.textContent = 'Браузер заблокировал сохранение черновика.'
    }
}
