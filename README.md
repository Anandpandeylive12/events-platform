1. Introduction
This project implements a full-stack event discovery platform that automatically collects public event data from online sources, processes it using Artificial Intelligence, and displays approved events to end users through a modern web interface.
The system simulates a real-world event aggregation product similar to platforms like Eventbrite or Meetup, with additional features such as admin moderation, AI-powered summaries, and real-time updates.

2. System Architecture
The application follows a modern client-server architecture.
Technology Stack
Layer	Technology
Frontend	Next.js (React)
Styling	Tailwind CSS
Backend	Next.js API Routes
Database	MongoDB Atlas
ORM	Mongoose
Authentication	Google OAuth (NextAuth)
AI	OpenAI / OpenRouter
Scraping	Puppeteer
Deployment	Vercel

3. Application Architecture Diagram (Logical)




 
5. Database Design
Event Schema
Field	Type
title	String
description	String
aiSummary	String
imageUrl	String
originalUrl	String
city	String
sourceName	String
status	new / approved / inactive
lastScrapedAt	Date



6. AI Integration
Each event is processed using a Large Language Model.
Purpose:
•	Generate short, user-friendly summaries.
•	Improve content quality.
AI Prompt:
        summarizeEvent(title, description)
Stored as:
        aiSummary

7. Admin System
The admin dashboard is protected using Google OAuth.
Admin URL: https://events-platform-beta.vercel.app/admin 
Admin Features
Feature
Google Login
Manual scraping trigger
Approve events
Unapprove events
Inactivate events
Reactivate events
Real-time statistics
Filtering (new/approved/inactive)

8. Event Status Lifecycle
Status	Meaning
new	Newly scraped
approved	Visible to users
inactive	Hidden from users
Only approved events are displayed on the public site.

9. Public User Interface
Home URL: https://events-platform-beta.vercel.app/
Features
Feature
Event cards
Search
Pagination
GET TICKETS modal
Lead capture
Real-time refresh
Only approved events


10. API Endpoints
API Table (Very Important)
Endpoint	Method	Purpose
/api/events	GET	Get approved events
/api/scrape/sydney	GET	Scrape Sydney.com
/api/admin/events	GET	All events (admin)
/api/admin/approve	POST	Update status
/api/admin/stats	GET	Dashboard stats
/api/leads	POST	Store user leads
/api/auth/*	GET	OAuth authentication

11. Real-Time Updates
The system uses polling every 3 seconds:
setInterval(load, 3000)
This ensures:
•	Admin changes appear immediately.
•	No manual page refresh needed.

12. Security
Area	Implementation
Authentication	Google OAuth
Admin access	Protected route
Database	MongoDB Atlas
API	Server-side only
Secrets	Environment variables

13. Deployment
The application is deployed using Vercel.
Environment Variables
Variable
MONGODB_URI
NEXTAUTH_SECRET
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
OPENAI_API_KEY

14. Professional Features Achieved
This project demonstrates:
Concept
Full-stack architecture
Real-time data systems
AI integration
OAuth authentication
Admin workflows
Data moderation
Production deployment

15. Limitations
Limitation
Scraping limited to one source
AI quota depends on API plan
No user accounts yet

16. Future Enhancements
Improvement
Multi-source scraping
Category classification
Recommendation system
Email alerts
User profiles
Mobile app

17. Conclusion
This project successfully demonstrates the design and implementation of a real-world event discovery platform with automated data ingestion, AI enrichment, admin moderation, and public user access.
The system closely mirrors professional SaaS architectures used in industry and provides a strong foundation for further expansion.

