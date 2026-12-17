const menu = [
    {
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with melted cheese, lettuce, tomato and pickles.',
        price: 8.99,
        imageUrl: 'assets/img/gallery/cheese-burger.png'
    },
    {
        name: 'Bacon Double Burger',
        description: 'Two beef patties topped with crispy bacon and melted cheese.',
        price: 11.99,
        imageUrl: 'assets/img/gallery/burger.png'
    },
    {
        name: 'Crispy Chicken Sandwich',
        description: 'Crispy chicken served on a toasted bun with fresh toppings.',
        price: 8.99,
        imageUrl: 'assets/img/gallery/crispy-sandwiches.png'
    },
    {
        name: 'Loaded Cheese Fries',
        description: 'Golden fries topped with melted cheese and crispy bacon.',
        price: 5.99,
        imageUrl: 'assets/img/gallery/loaded-fries.png'
    },
    {
        name: 'Classic Hot Dog',
        description: 'Grilled hot dog served on a toasted bun with ketchup and mustard.',
        price: 4.99,
        imageUrl: 'assets/img/gallery/hot-dog.png'
    },
    {
        name: 'French Fries',
        description: 'Golden, crispy fries lightly seasoned with salt.',
        price: 3.49,
        imageUrl: 'assets/img/gallery/french-fries.png'
    }
]

const menuItems = document.querySelector('#menuItems')

menu.forEach(item => {
    const div = document.createElement('div')
    menuItems.append(div)

    const { name, description, price, imageUrl } = item

    div.innerHTML = `
        <img class="img-fluid rounded-3" src="${imageUrl}" alt="${name}">
        <h5 class="fw-bold">${name}</h5>
        <p>${description}</p>
        <span class="text-primary fw-bold">$${price}</span>
    `
})

const events = [
    {
        id: 1,
        name: 'Downtown Food Truck Rally',
        location: 'Appleton, WI',
        date: '06/05/2027',
        time: '11:00 AM - 3:00 PM'
    },
    {
        id: 2,
        name: 'Summer Music Festival',
        location: 'Neenah, WI',
        date: '06/12/2027',
        time: '4:00 PM - 9:00 PM'
    },
    {
        id: 3,
        name: 'Community Market',
        location: 'Menasha, WI',
        date: '06/19/2027',
        time: '10:00 AM - 2:00 PM'
    },
    {
        id: 4,
        name: 'Food Truck Friday',
        location: 'Oshkosh, WI',
        date: '06/25/2027',
        time: '4:00 PM - 8:00 PM'
    },
    {
        id: 5,
        name: 'Independence Day Celebration',
        location: 'Green Bay, WI',
        date: '07/04/2027',
        time: '12:00 PM - 9:00 PM'
    }
]

const eventItems = document.querySelector('#eventItems')

events.forEach(event => {
    const div = document.createElement('div')
    eventItems.append(div)

    const { id, name, date } = event

    div.innerHTML = `
        <div class="card shadow-sm mb-3">
            <div class="card-body text-center">
                <h5 class="fw-bold">${name}</h5>
                <p>${date}</p>
                <a class="btn btn-primary" href="/event/${id}">
                    Event Details
                </a>
            </div>
        </div>
    `
})