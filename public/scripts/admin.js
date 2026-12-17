const addMenu = document.querySelector('#addMenu')

addMenu.addEventListener('click', () => {
    const name = document.querySelector('#menuName').value
    const description = document.querySelector('#menuDescription').value
    const price = document.querySelector('#menuPrice').value
    const imageUrl = document.querySelector('#menuImage').value

    if (!name || !description || !price || !imageUrl) {
        document.querySelector('#menuMessage').textContent = 'Please complete all fields.'
    } else {
        const menuItem = { name, description, price, imageUrl }

        console.log(menuItem)

        document.querySelector('#menuMessage').textContent = 'Menu item captured!'
    }
})

const addEvent = document.querySelector('#addEvent')

addEvent.addEventListener('click', () => {
    const name = document.querySelector('#eventName').value
    const location = document.querySelector('#eventLocation').value
    const date = document.querySelector('#eventDate').value
    const time = document.querySelector('#eventTime').value

    if (!name || !location || !date || !time) {
        document.querySelector('#eventMessage').textContent = 'Please complete all fields.'
    } else {
        const newEvent = { name, location, date, time }

        console.log(newEvent)

        document.querySelector('#eventMessage').textContent = 'Event captured!'
    }
})