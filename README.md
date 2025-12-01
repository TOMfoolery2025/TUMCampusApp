# TUMCampusAPP (Mobile)

A mobile campus companion app built with Expo/React Native.  
The app provides students with essential campus features: secure authentication, event discovery, campus map navigation, mensa menus, student chat, important building contacts, and profile management.

---

##  Setup
1. git clone https://github.com/GiftEna/TUMCampusAPP.git
2. npm install 
3. go to apps/server/ and create a .env.test in server and copy text in .env.example
4. cd TUMCampusApp
5. docker compose up -d 
6. npm run start:dev --workspace=@tum-campus/server
7. open new terminal 
8. cd apps/mobile/
9. yarn install 
10. yarn ios on mac or yarn android on windows

---

##  App Overview

1. **Authentication**
   - **Login Screen** - returning users log in.
   - **Sign Up Screen** - new users create an account.

2. **Main Tabs (after login)**  
   Once authenticated, students access the main interface containing:

   - **Events** - explore campus events, view details, or create new ones.
   - **Map** - navigate the campus map and locate key buildings.
   - **Mensa** - view the daily student mensa menu.
   - **Chat** - chat with other building campus students in real time.
   - **Contacts** - access all important building campus contacts and campus service numbers.
   - **Profile** - manage account details and settings.
   - **FAQ** - frequently asked question about building campus.
---
##  Profile

The **Profile** tab allows users to view and edit their personal and academic information.

### Features

- **Edit Personal Information**  
  Users can update their:
  - First name
  - Last name
  - Bio
  - Profile picture

- **Academic Information**  
  Users can change their academic details, including:
  - Degree level (e.g., Bachelor, Master)
  - Dual degree status
  - Study program

- **Automatic Sync**  
  All changes are saved and synced with the backend.

- **User Overview**  
  Displays the user's current profile details, academic status, and profile picture.

---
##  FAQ

The **FAQ** screen provides quick answers to common questions about the campus and university services.

### Features

- **Frequently Asked Questions**  
  Displays a list of the most important and commonly asked questions related to campus life, services, buildings, and student processes.

- **Expandable Questions**  
  Each question can be expanded to reveal the full answer.
---
##  Map

The **Map** tab provides an campus map to help users navigate university buildings and important locations.

### Features

- **Google Maps Integration**  
  The map is fully powered by Google Maps for accurate navigation and smooth interaction.

- **Building Locations**  
  Shows all relevant university buildings, lecture halls, libraries, and other campus facilities.

- **Markers & Details**  
  Each building is displayed as a marker. Tapping a marker reveals details such as:
  - Building name
  - Discription

- **Navigation Support**  
  Users can open a building in Google Maps for routing and navigation.

---

##  Mensa

The **Mensa** tab shows all available meals for the building campus canteen.

### Features

- **Today's Menu**  
  Displays the full mensa menu for the current day, including all available dishes.

- **Future Menus**  
  Users can browse menus for upcoming days to see what will be served later in the week.

- **Dynamic Pricing**  
  Each meal shows the correct price depending on the user category:
  - Student
  - Guest
  - Professor/Staff  
  

- **Meal Details**  
  Each entry includes the dish name, category (vegan, vegetarian, meat, etc.), and if available, ingredients and allergen information.

---

##  Chat

A built-in **student chat system** enables real-time communication.

### Capabilities
- View all chats / groups  
- Search or start conversations  
- Real-time messages via WebSockets 
- Send and receive text messages  
- Message timestamps  
- Optional: avatars, online status, image sharing  

---

##  Event

The **Events** tab allows students to discover what is happening on campus, join activities, and even create their own events.  
It is designed to make student life more connected, social, and interactive.

### Features

- **Event Discovery**  
  Students can browse all upcoming university, sport, and student-created events.  
  Each event card shows:
  - Title  
  - Event type (Campus, Sport, or User-created)  
  - Date & time  
  - Location  
  - Number of participants  

- **Event Details Page**  
  Tapping an event opens a detailed view including:
  - Full description  
  - Start time  
  - Event creator  
  - Participant count  
  - Exact location on the map  
  - Optional event image  

- **"I’m Going" Participation System**  
  Every event includes an **I’m Going** button:
  - When tapped, the user is added to the event’s participant list  
  - Participant count updates instantly  
  - User can toggle **Not Going** to remove themselves  
  - Only logged-in students can mark attendance  

- **Create Event**  
  Students can create their own events directly from the app.  
  The event creation screen allows input for:
  - Title  
  - Description  
  - Date and time  
  - Location name  
  - Optional capacity  
  - Automatic insertion of coordinates (shown via map)  
  - Event type (Campus, Sport, User)

  All events are stored on the backend and instantly visible to other users.

- **Event Chats & Announcements**  
  Each event includes built-in communication channels:
  - **Announcement thread** – only the event creator can post updates  
  - **Participant chat** – all attendees can send messages, ask questions, and coordinate  
  - Threads update in real time and support message history  

- **Google Maps Integration**  
  Each event location displays a pin on the campus map:
  - Shows exact coordinates  
  - Helps students navigate  
  - Useful for study groups, meetups, or sport events  

- **Organizer Permissions**  
  Users who created an event can:
  - Edit event details  
  - Post announcements  
  - Manage updates to the description or schedule  

The event system is fully backed by MongoDB with dedicated collections for:  
- Events  
- Event Participants  
- Threads  
- Messages  

---

##  Tech Stack

- **Framework:** Expo / React Native  
- **Language:** TypeScript  
- **Routing:** Expo Router (file-based)  
- **Real-Time Chat:** Firebase / Supabase / WebSockets  
- **Data Fetching:** Custom API helpers (`api.ts`, `profileApi.ts`)  


---
