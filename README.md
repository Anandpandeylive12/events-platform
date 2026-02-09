# Event Discovery Platform

A full-stack Event Discovery Platform that automatically collects public event data, processes it using AI, and displays approved events through a modern web interface with an admin moderation system.

Live Site: https://events-platform-beta.vercel.app  
Admin Dashboard: https://events-platform-beta.vercel.app/admin  

---

## Overview

This platform solves the problem of discovering and managing public events by providing:

• Automated event ingestion from public sources  
• Admin approval workflow  
• AI-generated event summaries  
• Public event browsing interface  
• Lead capture system  
• Real-time dashboard and moderation tools  

The system follows a professional data pipeline architecture used in production systems.

---

## Live Links

Public Website  
https://events-platform-beta.vercel.app/

Admin Dashboard  
https://events-platform-beta.vercel.app/admin

Admin access requires Google Login.

---

## Core Features

### Public User Features

• View approved events  
• Search events  
• Pagination support  
• AI-generated summaries  
• View event details  
• Get Tickets modal  
• Lead capture (email collection)  
• Real-time updates  

---

### Admin Features

• Google OAuth login  
• Fetch events from Sydney.com  
• Approve events  
• Unapprove events  
• Activate / Inactivate events  
• Event moderation dashboard  
• Real-time stats  

Stats include:

• Total events  
• Approved events  
• New events  
• Inactive events  
• Leads collected  

---

### AI Features

• Automatic AI-generated summaries
• Uses OpenRouter AI API
• Summaries stored in MongoDB
• Displayed on public event cards

---

## Tech Stack

Frontend  
• Next.js 16  
• React  
• Tailwind CSS  

Backend  
• Next.js API Routes  
• Node.js  

Database  
• MongoDB Atlas  
• Mongoose  

Authentication  
• NextAuth.js  
• Google OAuth  

Scraping  
• Puppeteer  

AI  
• OpenRouter API  

Deployment  
• Vercel  

---

## System Architecture

Sydney.com → Puppeteer Scraper → MongoDB → Admin Approval → Public Website

AI Pipeline:

Event → OpenRouter API → AI Summary → MongoDB → UI Display


---

## Database Schema

Event Collection

| Field | Type |
|------|------|
_id | ObjectId
title | String
description | String
aiSummary | String
imageUrl | String
originalUrl | String
sourceName | String
city | String
status | String
lastScrapedAt | Date

Lead Collection

| Field | Type |
|------|------|
_id | ObjectId
email | String
eventId | ObjectId
createdAt | Date

---

## API Documentation

### Public APIs

| Method | Endpoint | Description |
|------|----------|-------------|
GET | /api/events | Get approved events
POST | /api/leads | Save user email lead

---

### Admin APIs

| Method | Endpoint | Description |
|------|----------|-------------|
GET | /api/admin/events | Get all events
GET | /api/admin/stats | Get dashboard stats
POST | /api/admin/approve | Update event status
GET | /api/scrape/sydney | Scrape new events

---

## Event Status Workflow

new → approved → inactive
approved → new
inactive → new


Only approved events appear on the public website.

---

## Installation Guide

Clone repository
git clone https://github.com/yourusername/events-platform.git

cd events-platform
Install dependencies
npm install
Create .env.local
MONGODB_URI=your_mongodb_uri
NEXTAUTH_SECRET=your_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
OPENROUTER_API_KEY=your_openrouter_key


Run locally
npm run dev

Visit
http://localhost:3000


---

## Deployment

Deployed on Vercel

Production Links:

Public  
https://events-platform-beta.vercel.app/

Admin  
https://events-platform-beta.vercel.app/admin

---

## Admin Workflow

Step 1: Login via Google  
Step 2: Click "Fetch from Sydney.com"  
Step 3: Review new events  
Step 4: Click Approve  
Step 5: Approved events appear on homepage  

---

## AI Integration

Uses OpenRouter API for AI summaries.

Process:

app/
api/
admin/

lib/
mongodb.js
ai.js
scrapers/

models/
Event.js
Lead.js

