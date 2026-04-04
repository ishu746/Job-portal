# 🚀 Job Portal Application (Full Stack)

A modern full-stack **Job Portal Web Application** built with **Spring Boot + React**, designed to connect job seekers and employers with advanced features, clean UI, and real-world functionality.

---

## 🌟 Features

### 👤 Job Seeker

* Register & Login (JWT Authentication)
* Create & Update Profile
* Upload Resume
* Search Jobs with Filters (Location, Salary, Skills)
* Apply to Jobs
* Track Application Status

### 🏢 Employer

* Register & Login
* Post Jobs
* View Applicants
* Update Application Status (Pending / Selected / Rejected)
* Dashboard with Analytics

---

## 🔥 Advanced Features

* 🔍 **Smart Search System**

  * Keyword + Skill-based matching
  * Relevance scoring
  * Debounced live search (smooth UX)


* ⚡ **Optimized UX**

  * Debounced API calls
  * No UI flickering
  * Loading indicators

* 🌙 **Dark / Light Mode**

  * Global theme toggle
  * Persistent user preference

* 🔐 **Security**

  * JWT-based authentication
  * Role-based access control (RBAC)

---

## 🏗️ Tech Stack

### Backend

* Java 21
* Spring Boot 3
* Spring Security
* JWT Authentication
* MongoDB

### Frontend

* React 18
* Material-UI (MUI)
* Axios
* Context API

### Database

* MongoDB (Local / Atlas)

---

## 📂 Project Structure

```
backend/
├── controller/
├── service/
├── repository/
├── model/
├── security/

frontend/
├── components/
├── pages/
├── hooks/
├── contexts/
├── services/
```

---

## ⚙️ Installation & Setup

### 🔹 Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Runs on: `http://localhost:8081`

---

### 🔹 Frontend

```bash
cd frontend
npm install
npm start
```

Runs on: `http://localhost:3000`

---

## 🔐 Environment Variables

Configure:

* JWT Secret
* MongoDB URI

Example:

```
spring.data.mongodb.uri=mongodb://localhost:27017/jobportal
jwt.secret=your_secret_key
```

---

## 📊 API Endpoints (Sample)

* `POST /auth/login`
* `POST /jobs`
* `GET /jobs/search`
* `POST /applications/apply`
* `PUT /applications/{id}/status`

---

## 🧠 Key Implementation Highlights

* ✅ **Debounced Search with Request Cancellation**
* ✅ **Race Condition Handling (AbortController)**
* ✅ **Duplicate Application Prevention**
* ✅ **Manual Data Mapping (No DBRef – optimized for MongoDB)**
* ✅ **Smooth UI with Modern UX Patterns**

---

## 🚨 Challenges Solved

* Fixed multiple API calls using debouncing
* Resolved race conditions in search
* Fixed duplicate job applications
* Ensured consistent data modeling (removed DBRef issues)
* Improved UI consistency across pages

---

## 📸 Screenshots
* Home Page
  
<img width="1911" height="1028" alt="Screenshot 2026-04-04 135453" src="https://github.com/user-attachments/assets/738f94be-f619-4f50-8dcb-37ec540d91f8" />

* Employer Dashboard
  
<img width="1919" height="1031" alt="Screenshot 2026-04-04 135431" src="https://github.com/user-attachments/assets/58d26b02-1eda-477a-a6f8-7cc051684ef0" />

* JobSeeker Dashboard
  
<img width="1915" height="1023" alt="Screenshot 2026-04-04 135608" src="https://github.com/user-attachments/assets/586ed3a4-44a1-4285-94b1-73a71a546f80" />

* Job Listing Page
  
<img width="1912" height="1027" alt="Screenshot 2026-04-04 135651" src="https://github.com/user-attachments/assets/314d4d4a-5572-4868-9b71-aaf43159a9c6" />

* Profile Page
  
<img width="1918" height="1030" alt="image" src="https://github.com/user-attachments/assets/50e3cf79-ff5d-4a55-84b2-ce9f8925f5a4" />


## 🚀 Future Improvements

* AI-based job recommendation system
* Fake Job Detection (Planned / Optional)**
* Risk scoring based on job description & domain
* Real-time notifications (WebSockets)
* Email alerts
* Resume parsing (NLP)
* Deployment (Docker + Cloud)
* 

---

## 👨‍💻 Author

**Ishwari Satpute**

* GitHub: https://github.com/satpute-ishwari
* LinkedIn: https://linkedin.com/in/ishwari-satpute

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and feel free to contribute!

---
