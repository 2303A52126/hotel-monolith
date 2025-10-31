let rooms = [
  { id: 1, name: "Deluxe Room", price: 100 },
  { id: 2, name: "Suite Room", price: 200 }
];

let bookings = [];

module.exports = {
  getAllRooms: () => rooms,
  getRoomById: id => rooms.find(r => r.id == id),
  addBooking: data => {
    bookings.push(data);
    console.log("New Booking:", data);
  }
};
