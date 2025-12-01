// apps/mobile/app/data/eventsData.ts

export type EventCategory = "featured" | "sport" | "user";

export type EventDetails = {
    id: string;            // used in the URL /events/[id]
    title: string;
    category: EventCategory;
    date: string;          // e.g. "2025-04-24"
    time: string;          // e.g. "18:00"
    location: string;
    capacity: number;      // max people, e.g. 40
    initialGoing?: number; // default 0
    description: string;
};

// All events that appear anywhere on your page
export const eventsData: EventDetails[] = [
    // ===== FEATURED CAROUSEL EVENTS =====
    {
        id: "welcome-party",
        title: "Welcome Party",
        category: "featured",
        date: "2025-04-24",
        time: "18:00",
        location: "Campus Aula",
        capacity: 40,
        description:
            "Kick off the semester with music, snacks, and a relaxed meet-and-greet with students from all years. Perfect chance to make new friends.",
    },
    {
        id: "tech-meetup",
        title: "Tech Meetup",
        category: "featured",
        date: "2025-04-26",
        time: "17:30",
        location: "Innovation Lab",
        capacity: 40,
        description:
            "Short lightning talks by students about their side projects, followed by open networking. Bring your laptop or just your curiosity.",
    },
    {
        id: "career-fair",
        title: "Career Fair",
        category: "featured",
        date: "2025-05-02",
        time: "10:00",
        location: "Main Hall",
        capacity: 40,
        description:
            "Meet tech companies, start-ups, and recruiters. Get feedback on your CV, ask about internships, and discover new career paths.",
    },
    {
        id: "guest-lecture",
        title: "Guest Lecture",
        category: "featured",
        date: "2025-05-05",
        time: "16:00",
        location: "Auditorium 3.02",
        capacity: 40,
        description:
            "A guest speaker from industry shares insights about working in modern software engineering teams and how uni projects translate into real jobs.",
    },

    // ===== SPORTS EVENTS (WEEKLY CALENDAR) =====
    {
        id: "basketball-training",
        title: "Basketball Training",
        category: "sport",
        date: "2025-04-21",
        time: "16:00",
        location: "Sports Hall A",
        capacity: 40,
        description:
            "Casual basketball training session open to all skill levels. Warm-up, drills, and a friendly scrimmage at the end.",
    },
    {
        id: "yoga-session",
        title: "Evening Yoga",
        category: "sport",
        date: "2025-04-21",
        time: "18:30",
        location: "Dance Studio",
        capacity: 40,
        description:
            "Relaxing yoga session to stretch after classes. Bring a mat if you have one; a limited number of mats are available on site.",
    },
    {
        id: "football-training",
        title: "Football Training",
        category: "sport",
        date: "2025-04-22",
        time: "17:15",
        location: "Campus Pitch",
        capacity: 40,
        description:
            "Mixed friendly football training focusing on short games and basic tactics. Cleats recommended but not required.",
    },
    {
        id: "volleyball-training",
        title: "Volleyball Training",
        category: "sport",
        date: "2025-04-23",
        time: "19:00",
        location: "Sports Hall B",
        capacity: 40,
        description:
            "Join the weekly volleyball training. We split into teams based on level and play short sets.",
    },
    {
        id: "swimming-session",
        title: "Swimming Session",
        category: "sport",
        date: "2025-04-24",
        time: "18:00",
        location: "City Pool",
        capacity: 40,
        description:
            "Lane swimming for all levels. Great for building endurance after a long week of lectures.",
    },
    {
        id: "badminton-club",
        title: "Badminton Club",
        category: "sport",
        date: "2025-04-25",
        time: "15:30",
        location: "Sports Hall C",
        capacity: 40,
        description:
            "Open badminton meetup. We rotate partners frequently so everyone gets to play.",
    },
    {
        id: "climbing-session",
        title: "Climbing Session",
        category: "sport",
        date: "2025-04-26",
        time: "11:00",
        location: "Climbing Gym",
        capacity: 40,
        description:
            "Indoor bouldering trip to the local climbing gym. Perfect for beginners, with a short intro on safety.",
    },
    {
        id: "running-group",
        title: "Running Group",
        category: "sport",
        date: "2025-04-27",
        time: "10:00",
        location: "Campus Main Entrance",
        capacity: 40,
        description:
            "Easy-paced run around campus and nearby parks. Great way to stay active and talk with fellow students.",
    },

    // ===== USER EVENTS (BOTTOM SECTION) =====
    {
        id: "user-study-group-linear-algebra",
        title: "Study Group: Linear Algebra",
        category: "user",
        date: "2025-04-21",
        time: "18:00",
        location: "Library Room 2.14",
        capacity: 40,
        description:
            "Small student-organized study group going through past exam problems and tricky concepts from the lecture.",
    },
    {
        id: "user-board-games-night",
        title: "Board Games Night",
        category: "user",
        date: "2025-04-22",
        time: "20:00",
        location: "Dorm Common Room",
        capacity: 40,
        description:
            "Relaxed board game night with classics and a few strategy games. Feel free to bring your own favourites.",
    },
    {
        id: "user-morning-run",
        title: "Morning Run",
        category: "user",
        date: "2025-04-23",
        time: "07:30",
        location: "Campus Main Entrance",
        capacity: 40,
        description:
            "Student-organized morning run before lectures. Pace is easy and conversation-friendly.",
    },
    {
        id: "user-project-meetup-web-app",
        title: "Project Meet-Up: Web App",
        category: "user",
        date: "2025-04-24",
        time: "15:00",
        location: "Lab 1.05",
        capacity: 40,
        description:
            "Team coordination meeting for a student side project building a small web app. Open to anyone interested in helping.",
    },
    {
        id: "user-movie-night",
        title: "Movie Night",
        category: "user",
        date: "2025-04-25",
        time: "21:00",
        location: "Auditorium 2.01",
        capacity: 40,
        description:
            "Casual movie screening organized by students. Snacks are welcome, and we vote on the film in a group chat beforehand.",
    },
    {
        id: "user-weekend-brunch",
        title: "Weekend Brunch",
        category: "user",
        date: "2025-04-27",
        time: "11:00",
        location: "Cafeteria",
        capacity: 40,
        description:
            "Sunday brunch hang-out with coffee, pastries, and a chance to plan the upcoming week together.",
    },
];