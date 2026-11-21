export const saveBookings = (bookings) => {
  localStorage.setItem('bookings', JSON.stringify(bookings))
}

export const getBookings = () => {
  const bookings = localStorage.getItem("bookings");
  if (!bookings) {
    return [];
  }
  return JSON.parse(bookings).map((b) => ({ ...b, dateValue: new Date(b.dateValue) }));
};

const demoUser = { name: "Ali Hassan", phone: "70 123 456", password: "1234" }

export const saveUsers = (users) => {
  localStorage.setItem('users', JSON.stringify(users))
}

export const getUsers = () => {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [demoUser];
};

export const saveUser = (user) => {
  if (user) {
    localStorage.setItem('user', JSON.stringify(user))
  } else {
    localStorage.removeItem('user')
  }
}

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};
