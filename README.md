# BidSecure: Secure Real-Time Auction Platform
This project was originally developed in 2023 as an academic system for online auction management.

An interactive frontend simulation of a secure auction platform demonstrating client-side real-time bidding and cybersecurity attack scenarios. 

This application serves as a portfolio project that highlights modern frontend architecture, robust UI/UX design, and practical cybersecurity concepts in a completely contained, client-side environment. Its primary purpose is to demonstrate secure system behavior and provide a safe, visual simulation of common web attack vectors.

## Key Highlights

* Simulated real-time bidding system driven by client-side logic.
* Dual-mode security model (Safe vs. Vulnerable).
* Role-Based Access Control (RBAC) governing protected routes.
* Security logging dashboard for real-time threat auditing.
* Frontend-only system design simulating backend operations.

## Security Demonstration Model

To effectively demonstrate application security concepts, BidSecure operates under two distinct models:

* **Safe Mode**: Represents production-ready secure behavior. All inputs are strictly sanitized, and malicious payloads are caught and logged without execution.
* **Vulnerable Mode**: An intentional configuration designed for educational purposes. It bypasses sanitization to demonstrate how cross-site scripting (XSS) and other attack vectors behave.

**Disclaimer**: Vulnerable Mode is strictly for demonstration and is NOT realistic for production systems. For safety, no actual malicious scripts are ever executed in the DOM; all attacks are simulated safely to visualize the vulnerability.

## System Design Overview

This project simulates backend behavior entirely on the client for demonstration purposes.

* **Architecture**: Frontend-only implementation utilizing Next.js (App Router).
* **State Management**: Built on Zustand for global state, combined with `localStorage` persistence to mimic backend database behavior across browser reloads.
* **Data Flow**: Bids, authentication tokens, and user-generated content are validated and processed synchronously in the browser.

## Features

### Core Features
* **Real-Time Bidding**: Simulated bot logic that injects automated bids to mimic an active auction environment purely through client-side scripting.
* **Auction Creation**: Capability for authenticated users to generate and list their own items.
* **User Dashboard**: A centralized interface for tracking active bids, auction outcomes, and personal listings.

### Cybersecurity Features
* **XSS Attack Simulation**: Visual demonstrations of how malicious payloads can exploit unsanitized inputs.
* **Input Sanitization**: Regex-based validation and encoding of user-submitted data.
* **Role-Based Access Control (RBAC)**: Strict segregation between standard user actions and administrative privileges.
* **Security Logging Dashboard**: Real-time auditing of failed authentication attempts, anomalous bid amounts, and blocked XSS payloads.

## Authentication & RBAC

* **Mock Authentication**: Generates simulated JSON Web Tokens (JWT) upon successful login.
* **Role-Based Access**: Defines strict boundaries between `USER` and `ADMIN` roles, heavily restricting access to sensitive routes like the Admin Panel and Security Center.
* **Session Handling**: Manages session state via `localStorage`, actively monitoring token expiration to trigger automatic logouts and secure route redirects.

## Security Concepts Demonstrated

* **XSS Prevention vs. Exploitation**: Clear juxtaposition of raw, dangerous input handling versus secure, encoded data rendering.
* **Input Validation**: Ensuring that data types (e.g., bid amounts, item durations) fall within logical, secure boundaries before processing.
* **Audit Logging**: Maintaining a centralized log of system anomalies to trace potential malicious behavior or reconnaissance.
* **Access Control Enforcement**: Demonstrating how frontend route protection and conditional rendering secure restricted resources.

## Tech Stack

* Next.js
* Tailwind CSS
* Zustand
* Framer Motion
* Lucide React
* Date-fns

## Deployment

* Can be seamlessly deployed on platforms like Vercel.
* Can be exported as static HTML/CSS/JS for GitHub Pages.
* Requires zero backend setup or database provisioning.

## Known Limitations

* **No Backend**: There is no live server, API, or database. Data persistence is limited to the local browser environment.
* **Simulated Authentication**: Tokens are generated on the client and are not cryptographically signed or validated by an authoritative server.
* **Simulated Vulnerabilities**: Vulnerable Mode is an intentional, controlled simulation. Real-world exploitation mechanics are abstracted for safety.
* **Simulated Real-Time Updates**: Bidding concurrency and websocket-like updates are simulated using client-side intervals and timeouts.

## How to Run Locally

```bash
npm install
npm run dev
```

Navigate to `http://localhost:3000`