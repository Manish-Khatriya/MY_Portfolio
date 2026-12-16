# Manish Khatriya — Java Full Stack Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **styled-components**, and a secure **Node.js / Express + Nodemailer** backend email service.

---

## Key Features

- **Java Full Stack Identity:** Tailored Hero, About Me, and prioritized Skills sections highlighting Java, Spring Boot, RESTful APIs, Hibernate/JPA, MySQL, and modern web frontend technologies.
- **Featured Projects Showcase:** Filterable project grid (`All Projects`, `Java / Web`, `Flutter`) with uncropped 16:9 previews, live demo links, and GitHub repositories.
- **Experience Timeline & Academic Roadmap:** Clean vertical internship timeline (with company links and original certificates) and a connected horizontal academic progression roadmap (`Class X → Class XII → B.Tech Graduated`).
- **Dark / Light Mode:** Persisted theme switcher in the sticky navigation bar.
- **Smooth Performance:** Code-split below-the-fold sections (`React.lazy`), memoized cards (`React.memo`), shared `requestAnimationFrame` scroll-reveal animations, and a top scroll progress bar.
- **Secure Contact Form:** End-to-end email delivery with frontend & server-side validation, honeypot spam protection, duplicate submission guard, and IP rate limiting.

---

## Featured Projects

| Project | Stack | Links |
| --- | --- | --- |
| **PlayX – Gaming Accessories Platform** | Java, Spring Boot, RESTful APIs, MySQL, HTML, CSS, JavaScript, Razorpay | [Live Demo](https://playx-frontend.vercel.app/) · [GitHub](https://github.com/Manish-Khatriya/PlayX) |
| **LocalLoom – Local Service Marketplace** | Java, Spring Boot, RESTful APIs, Hibernate/JPA, MySQL, HTML, CSS, JavaScript | [Live Demo](https://localservice-customer.onrender.com/) · [GitHub](https://github.com/Manish-Khatriya/LocalLoom) |
| **Online Book Store** | Java, JSP, Servlets, MySQL, HTML, CSS, JavaScript | [GitHub](https://github.com/Manish-Khatriya/Online-Book-Store) |
| **Hotel Booking System** | Java, JSP, Servlets, MySQL, HTML, CSS, JavaScript | [GitHub](https://github.com/Manish-Khatriya/Hotel-Booking-System) |

---

## Tech Stack

- **Primary Skills:** Java, Core Java, Advanced Java, Spring Boot, Spring Framework, RESTful APIs, Hibernate / JPA, MySQL, SQL, HTML, CSS, JavaScript
- **Developer Tools:** Git & GitHub, Maven, Postman, Database Management, API Integration
- **AI Tools:** ChatGPT, Gemini AI, Antigravity
- **Additional Knowledge:** Flutter, Dart, Firebase

---

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Manish-Khatriya/MY_Portfolio.git
cd MY_Portfolio
```

### 2. Install dependencies
```bash
npm install
cd server && npm install
cd ..
```

### 3. Configure Contact Email Environment Variables
Copy `server/.env.example` to `server/.env` and add your SMTP credentials (for Gmail, use a 16-character Google App Password):
```env
PORT=5000
ALLOWED_ORIGINS=http://localhost:3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_RECEIVER_EMAIL=your-email@gmail.com
```

### 4. Run locally
Start the backend email server and React frontend in two terminals:
```bash
# Terminal 1 — Contact Email Backend (http://localhost:5000)
cd server
npm start

# Terminal 2 — React Frontend (http://localhost:3000)
npm start
```

---

## Deployment (Vercel)

This repository includes a serverless contact endpoint at `api/contact.js`. To deploy on **Vercel**:
1. Import `https://github.com/Manish-Khatriya/MY_Portfolio` in Vercel.
2. Add `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECEIVER_EMAIL` under **Project Settings → Environment Variables**.
3. Deploy — both the React portfolio and `/api/contact` will work seamlessly.

---

## Connect

- **GitHub:** [github.com/Manish-Khatriya](https://github.com/Manish-Khatriya)
- **LinkedIn:** [linkedin.com/in/manish-khatriya-ab8763249](https://linkedin.com/in/manish-khatriya-ab8763249)
