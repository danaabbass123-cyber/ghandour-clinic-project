// ---------- Bookings ----------
export const saveBookings = (bookings) => {
  localStorage.setItem('bookings', JSON.stringify(bookings))
}

export const getBookings = () => {
  const bookings = localStorage.getItem("bookings"); // get bookings from local storage
  if (!bookings) {
    return [];
  }
  // JSON turns a Date into text, so we turn dateValue back into a real Date
  return JSON.parse(bookings).map((b) => ({ ...b, dateValue: new Date(b.dateValue) }));
};

// ---------- Patient accounts ----------
const demoUser = { name: "Ali Hassan", phone: "70 123 456", password: "1234" }

export const saveUsers = (users) => {
  localStorage.setItem('users', JSON.stringify(users))
}

export const getUsers = () => {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [demoUser];
};

// ---------- Who is signed in ----------
export const saveUser = (user) => {
  if (user) {
    localStorage.setItem('user', JSON.stringify(user))
  } else {
    localStorage.removeItem('user') // log out = forget the user
  }
}

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};
