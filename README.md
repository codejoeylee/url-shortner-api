# Overview

I built this project to get hands-on experience designing and shipping a full-stack REST API. The goal was to learn how backend services, databases, and routing work together in a real application instead of just tutorials.

This software is a URL shortener service. You give it a long URL and it generates a short code you can share. It tracks every click with timestamps and user-agent data, then shows stats like total clicks, clicks in the last 7 days, and daily breakdowns. It also has endpoints to list all shortened URLs.

I created this to practice building CRUD APIs, working with MongoDB, handling recursion for collision checking, and using ES6 array methods for data processing. It helped me understand async/await, error handling, and how to structure a Fastify project with separate routes, controllers, and models.

[Software Demo Video](http://youtube.link.goes.here)

# Development Environment

**Tools I used to build this:**

- **VS Code** - Code editor
- **Node.js v20** - JavaScript runtime
- **npm** - Package manager for installing dependencies
- **Postman/Hoppie** - API testing
- **MongoDB Compass** - Visualize database documents
- **Git** - Version control

**Programming language and stack:**

- **JavaScript ES6+** - Main language with async/await, arrow functions, destructuring
- **Fastify** - Web framework for building the API. Chose it over Express for better performance
- **MongoDB** - NoSQL database for storing URLs and click logs
- **Mongoose** - ODM to model data and run queries
- **nanoid** - Generate short, unique IDs for the links
- **dayjs** - Date parsing and formatting for stats

# Useful Websites

- [Fastify Documentation](https://www.fastify.io/docs/latest/)
- [Mongoose Docs - Queries](https://mongoosejs.com/docs/queries.html)
- [MDN - Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [MongoDB Atlas Setup Guide](https://www.mongodb.com/docs/atlas/getting-started/)
- [nanoid GitHub](https://github.com/ai/nanoid)
- [dayjs Documentation](https://day.js.org/docs/en/installation/installation)

# Future Work

- **User accounts + authentication** - Let users sign up so they can manage only their own links
- **Custom short codes** - Allow users to pick their own alias instead of random ones
- **Link expiration** - Add `expiresAt` field so old links can auto-delete
- **Rate limiting** - Use `@fastify/rate-limit` to stop spam on `/shorten`
- **Better URL validation** - Replace `startsWith('http')` with `validator.isURL()` to catch bad URLs
- **QR code generation** - Return a QR image for each short URL
- **Deeper analytics** - Track country, referrer, and device type from clicks
- **Frontend dashboard** - Build a React page to create links and view charts without Postman
- **Redis caching** - Cache hot redirects to reduce MongoDB reads
