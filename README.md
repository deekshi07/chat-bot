<div align="center">

# 💬 Real-Time GraphQL Chat Platform

**A responsive, production-ready real-time messaging application built with React 18, TypeScript, Apollo Client, GraphQL subscriptions, and Nhost backend-as-a-service.**

[![React](https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GraphQL](https://img.shields.io/badge/GraphQL-Apollo_Client-E10098?style=for-the-badge&logo=graphql&logoColor=white)](https://graphql.org)
[![Nhost](https://img.shields.io/badge/Nhost-Backend_Auth-0070F3?style=for-the-badge)](https://nhost.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

[Overview](#-overview) • [Architecture](#-architecture) • [Features](#-key-features) • [Quickstart](#-quickstart-guide) • [Configuration](#-configuration)

</div>

---

## 💡 Overview

This application delivers a live, low-latency collaborative chat experience. Utilizing **Apollo Client** paired with **Nhost Hasura GraphQL**, messages are synchronized in real time via WebSocket subscriptions alongside secure user authentication and session management.

---

## 🏗️ Architecture

```mermaid
flowchart TD
    Client([React 18 / TypeScript SPA]) --> AuthWrapper["Nhost Auth Provider"]
    AuthWrapper --> ApolloProvider["Apollo Client (GraphQL Engine)"]

    subgraph RealTimeSync["Backend Data Synchronization"]
        ApolloProvider -->|WebSocket Subscriptions| GraphQLServer["Nhost GraphQL Endpoint"]
        ApolloProvider -->|Queries & Mutations| PostgresDB[("PostgreSQL Database")]
        GraphQLServer --> PostgresDB
    end

    subgraph UIComponents["User Interface"]
        Header["Header & User Profile"]
        Sidebar["Conversations & Channel Selector"]
        ChatWindow["Live Message Stream & Composer"]
    end

    ApolloProvider --> Header
    ApolloProvider --> Sidebar
    ApolloProvider --> ChatWindow
```

---

## ✨ Key Features

- **⚡ Real-Time Subscriptions**: Instant message delivery and typing synchronization powered by Apollo GraphQL WebSockets.
- **🔐 Secure User Authentication**: Multi-channel user sign-in and session persistence managed by Nhost Auth.
- **📱 Responsive UI**: Polished, modern chat layout built with Tailwind CSS, custom scrollbars, and Lucide React icons.
- **🛡️ 100% Type-Safe**: Strict TypeScript interfaces across GraphQL queries, mutation variables, and React component props.

---

## 🚀 Quickstart Guide

### 1. Clone the Repository
```bash
git clone https://github.com/deekshi07/chat-bot.git
cd chat-bot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Provide your Nhost project subdomain and region:
```env
VITE_NHOST_SUBDOMAIN=your_nhost_subdomain
VITE_NHOST_REGION=your_nhost_region
```

### 4. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 📄 License

This project is open-source and licensed under the [MIT License](LICENSE).
