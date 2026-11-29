let d = [
  {
    Location: "Sydney",
    NoOfRooms: "1-One",
    checkInDate: "07/10/2026",
    checkOutDate: "08/10/2026",
    adultsPerRoom: "1-One",
  },

  {
    Location: "Melbourne",
    NoOfRooms: "2 - Two",
    checkInDate: "08/10/2026",
    checkOutDate: "09/10/2026",
    adultsPerRoom: "1-One",
  },

  {
    Location: "London",
    NoOfRooms: "2 - Two",
    checkInDate: "09/10/2026",
    checkOutDate: "10/10/2026",
    adultsPerRoom: "2-Two",
  },
];
//Access by Index 
console.log(d[1]); // {Location : Melbourne.....}
console.log(d[2].Location);
console.log(d[2].NoOfRooms);