import schedule from "../data/schedule"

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

// Book page - step 1: the days the clinic is open (and their times)
export const getAvailableDays = () => {
  return schedule
}

// Book page - step 2: the times already booked on this day, so the rest are available
export const getBookedTimes = (branch, date) => {
  return getBookings()
    .filter((b) => b.branch === branch && b.date === date)
    .map((b) => b.time)
}

// Book page - step 3: save one new booking
export const addBooking = (booking) => {
  saveBookings([...getBookings(), booking])
}

// My bookings: only the bookings of this user
export const getUserBookings = (phone) => {
  return getBookings().filter((b) => b.phone === phone)
}

// Cancel one booking
export const deleteBooking = (id) => {
  saveBookings(getBookings().filter((b) => b.id !== id))
}

const demoUser = { name: "Ali Hassan", phone: "+96170123456", password: "Abc@1234" }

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
