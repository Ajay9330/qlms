# QLMS – Quality Learning Management System



---

## Table of contents

1. [Project overview](#project-overview)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Database schema](#database-schema)
5. [Contributing](#contributing)

---

## Project Overview

- Serve as a **learning portal** where teachers upload courses, topics, notes & code snippets while students consume content and give feedback.
- Demonstrate **end‑to‑end best practices**: JWT‑based auth, strict role separation, Redux Toolkit state‑management, modular React components, Gradle‑managed Spring Boot.
- Provide an **extensible foundation** – new features (chat, analytics, etc.) can be added without breaking existing contracts.

---

## Features

### Users

Manage users with clearly defined roles – admin, teacher, and student. Each user must complete a profile, undergo an approval process, and is authenticated using JWT.

### Courses

Teachers can create and manage courses. Each course serves as a high-level container for organized learning content.

### Topics

Courses are divided into topics that encapsulate modular learning content. These topics are markdown-supported to allow flexible formatting.

### Codes & Notes

Teachers can attach executable code snippets and detailed markdown notes to specific topics to enrich the learning experience.

### Feedbacks & Comments

Students can provide anonymous feedback and comments to help improve learning material. Teachers can reply to feedback while preserving anonymity.

### Checklists

Students can track their learning progress using customizable checklists tied to each topic, ensuring structured and goal-oriented study.

Additional planned capabilities include integration with analytics dashboards, chat features for student-teacher interactions, and seamless file upload support.

---

## Tech stack

| Layer               | Main libs / frameworks                                                                  | Notes                                                                        |
| ------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Backend**         | Spring Boot 3, Spring Security, JPA/Hibernate, Gradle                                   | Stateless JWT auth, layered architecture (controller → service → repository) |
| **Database**        | PostgreSQL (✓ tested) or any JDBC‑compatible RDBMS                                      | Schema shown above  │                                                        |
| **Frontend**        | React 18, Vite, React‑Router, Redux Toolkit, Tailwind CSS+ Daisy UI, Lucide‑React icons | Component‑driven UI & Hook‑based API service layer                           |
| **Version Control** | Git, GitLab                                                                             | Branch-based development, PR workflows                                       |
| **Dev Tools**       | Docker, Node.js, Java                                                                   | Supports containerization, multi-platform builds, and server-side scripting  |

---

## Database schema

Entity highlights (see `designs/flow.png` for complete diagram):

| Table / Entity | Purpose                                                                                       | Relationships                                                                         |
| -------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **users**      | Accounts with `ROLE_STUDENT`, `ROLE_TEACHER`, `ROLE_ADMIN`. Holds profile flags & avatar URL. | 1‑\* with `courses`, `codes`, `notes`, `feedbacks`, `comments`, bridging `checklist`. |
| **courses**    | High‑level container created by a teacher.                                                    | 1‑\* to `topics`.                                                                     |
| **topics**     | Atomic learning unit (markdown content + code).                                               | *‑* via `checklist` (student completion tracking).                                    |
| **codes**      | Executable code‐snippets attached to a topic & authored by a user.                            | FK → `topics`, `users`.                                                               |
| **notes**      | Markdown notes per topic.                                                                     | FK → `topics`, `users`.                                                               |
| **feedbacks**  | Anonymous student feedback with optional teacher reply.                                       | FK → `topics`, `users`.                                                               |
| **comments**   | Public comments on a topic.                                                                   | FK → `topics`, `users`.                                                               |
| **checklist**  | Join table \<student,user> ×  signalling progress.                                            | PK = (`user_id`,`topic_id`).                                                          |

---

## Contributing

1. Fork → feature branch → PR.
2. Follow the commit style in [README.md](README.md).
3. All PRs must pass CI & include relevant tests.

Thanks for making QLMS better.