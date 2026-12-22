# ViewBox Backend

A YouTube-inspired backend API built with **Node.js**, **Express.js**, **MongoDB** and **MongoDB Aggregation**. ViewBox supports user authentication, video uploads, playlists, likes, comments, tweets, and channel subscriptions.

## Features

- **User & Auth:** Registration, login, JWT authentication (`refreshToken`), avatars, cover images, and watch history tracking.
- **Videos:** Upload videos and thumbnails, manage visibility (`isPublished`), track duration, and count views.
- **Social & Engagement:** Like videos, comments, or tweets; post comments on videos; share short text tweets.
- **Playlists:** Create custom playlists and organize multiple videos.
- **Subscriptions:** Subscribe to channels and manage creator-subscriber relationships.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB

## Database Schema

![ViewBox Database Diagram](./db-diagram.svg)
*(Export your diagram from drawDB as a PNG/SVG and place it at `./db-diagram.svg`)*

### Collections Overview

| Collection | Key Fields | Purpose |
| :--- | :--- | :--- |
| **`users`** | `id`, `username`, `email`, `fullName`, `avatar`, `coverImage`, `password`, `refreshToken`, `watchHistory`, `createdAt`, `updatedAt` | Stores user profiles, auth tokens, and watched video references. |
| **`videos`** | `id`, `videoFile`, `thumbnail`, `owner`, `title`, `description`, `duration`, `views`, `isPublished`, `createdAt`, `updatedAt` | Stores uploaded video metadata, media links, and owner reference. |
| **`subscriptions`** | `id`, `subscriber`, `channel`, `createdAt`, `updatedAt` | Maps users (`subscriber`) to the creators (`channel`) they follow. |
| **`tweets`** | `id`, `owner`, `content`, `createdAt`, `updatedAt` | Short text posts/updates created by users. |
| **`comments`** | `id`, `content`, `owner`, `video`, `createdAt`, `updatedAt` | User comments attached to specific videos. |
| **`playlists`** | `id`, `name`, `description`, `videos`, `owner`, `createdAt`, `updatedAt` | User-curated collections of videos. |
| **`likes`** | `id`, `likedBy`, `video`, `comment`, `tweet`, `createdAt` | Tracks likes on videos, comments, or tweets. |

### Key Relationships
- **Users → Videos:** One-to-many (`videos.owner` → `users.id`)
- **Users → Watch History:** `users.watchHistory` references `videos.id`
- **Users → Subscriptions:** Users act as both `subscriber` and `channel`
- **Users → Tweets / Comments / Playlists:** One-to-many via `owner`
- **Videos → Comments / Playlists:** Comments link via `comments.video`; playlists reference `videos.id`
- **Likes → Targets:** `likes.likedBy` links to `users.id` and can target a `video`, `comment`, or `tweet`

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/](https://github.com/)chandrakant-umrekar/view_box.git
   cd viewbox
