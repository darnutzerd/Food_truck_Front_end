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


const { pathname } = window.location
const [, , eventId] = pathname.split('/')



const found = events.find(event => event.id.toString() === eventId)

if (found) {
    const { name, location, date, time } = found

    document.querySelector('#eventName').textContent = name
    document.querySelector('#eventLocation').textContent = location
    document.querySelector('#eventDate').textContent = date
    document.querySelector('#eventTime').textContent = time
}