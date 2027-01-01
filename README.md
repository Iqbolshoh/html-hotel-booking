# 🏨 HotelBook — HTML Hotel Booking Landing Page

A one-page **hotel landing page** for a fictional hotel brand, **HotelBook**. 🛏️ It shows a full-screen hero, three popular rooms with their nightly price in so'm, an About block, a contact form and a footer. A **Book Now** button opens a booking pop-up that checks the dates and shows the total for your stay.

Plain **HTML, CSS and JavaScript**. No build step, no dependencies, no backend. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🧭 **Sticky navigation bar** with anchor links to Home, Rooms, About and Contact.
- 🌃 **Full-screen hero** with a darkened hotel photo and a **Start Booking** call to action.
- 🛏️ **Popular Rooms** grid: Luxury Suite (1 920 000 so'm), Deluxe Room (1 410 000 so'm) and Standard Room (890 000 so'm) per night, each with a photo and a **Book this room** button.
- 💡 **About Us** block with three highlight cards (500+ hotels, fast booking, best prices).
- 📩 **Contact section** with a name / email / message form that shows an error or a thank-you message, next to clickable email and phone links.
- 🧾 **Booking pop-up** with name, room and check-in / check-out dates. Past dates and a check-out before check-in are blocked.
- 💰 **Live total** in so'm: nights × nightly price, updated as you pick the dates.
- ⌨️ Closes with ✕, **Esc** or a click outside, and focus returns to the button that opened it.
- 📱 **Responsive** layout: three, two or one room column, and a compact navbar at 390 px.
- ✨ **Hover effects** on buttons, room cards and About cards.
- 🔗 **Footer** with quick links and the hotel's contact details.

## 📸 Screenshots

### 🖥 Desktop (1440 px)

| Hero | Popular rooms |
| :---: | :---: |
| ![Hero](./screenshots/hero.webp) | ![Popular rooms](./screenshots/rooms.webp) |

| About us | Footer |
| :---: | :---: |
| ![About us](./screenshots/about.webp) | ![Footer](./screenshots/footer.webp) |

### 🧾 Booking pop-up

| Opened with Book Now | Submitted empty |
| :---: | :---: |
| ![Booking pop-up](./screenshots/booking-modal.webp) | ![Booking error](./screenshots/booking-errors.webp) |

| Filled in, with the total | Booking confirmed |
| :---: | :---: |
| ![Booking filled in](./screenshots/booking-filled.webp) | ![Booking confirmed](./screenshots/booking-success.webp) |

### 📩 Contact form

| Empty form | Submitted empty | Sent |
| :---: | :---: | :---: |
| ![Contact](./screenshots/contact.webp) | ![Contact error](./screenshots/contact-errors.webp) | ![Contact sent](./screenshots/contact-success.webp) |

### 📱 Mobile (390 px)

| Hero | Rooms | Booking | Contact |
| :---: | :---: | :---: | :---: |
| <img src="./screenshots/mobile-hero.webp" alt="Mobile hero" width="200"> | <img src="./screenshots/mobile-rooms.webp" alt="Mobile rooms" width="200"> | <img src="./screenshots/mobile-booking.webp" alt="Mobile booking" width="200"> | <img src="./screenshots/mobile-contact.webp" alt="Mobile contact" width="200"> |

## 🧭 How to Use

1. 👀 Scroll through the page, or jump to a section from the navigation bar.
2. 🛏️ Compare the three rooms and their nightly prices in so'm.
3. 🧾 Click **Book Now**, **Start Booking** or a room's **Book this room** button.
4. 📅 Enter your name, pick a room and the dates, and check the total.
5. ✅ Click **Confirm Booking**, or close the pop-up with ✕, **Esc** or a click outside.

> ℹ️ This is a front-end demo: the forms are not connected to a server and nothing is sent anywhere.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/html-hotel-booking.git
cd html-hotel-booking
```

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

🌐 Room and hero photos load from Unsplash, so an internet connection is needed for the images.

## 🗂 Structure

```text
html-hotel-booking/
├── index.html      # page markup: navbar, hero, rooms, about, contact, footer, booking pop-up
├── style.css       # all styles
├── script.js       # booking pop-up, date checks, so'm total, form messages
├── screenshots/    # images used in this README
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5** for the page structure
- 🎨 **CSS3** with Flexbox and Grid for the layout
- ⚙️ **Vanilla JavaScript** for the booking pop-up and form checks
- 🖼 **Unsplash** photos for the hero and rooms

## 🤝 Contributing

Contributions are welcome! 🎯 Ideas: a room detail page, a gallery, guest reviews, or a dark mode.

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-idea`
3. Commit your changes: `git commit -m "feat: add my idea"`
4. Push and open a pull request

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
