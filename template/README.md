# YesPunks

**Same data. New light.**

YesPunks is a transformation layer for the original **CryptoPunks dataset**.

It exposes the data through a programmable API and rendering pipeline so builders can create tools, art, and interfaces around the Punks universe.

The artwork is not only the image —  
it is the **logic that makes the image possible**.

---

# Builder Starter

This repository provides a minimal starter for building with the **YesPunks API**.

Included:

- shared YesPunks UI theme
- API integration
- random YesPunk loader
- SVG rendering pipeline
- simple builder structure

This is designed as the **first entry point for builders**.

---

# Install

Clone the starter:

```bash
git clone https://github.com/yespunks/yespunks-starter
cd yespunks-starter
npm install
npm run dev
```

Or generate a project with the CLI:

```bash
npx create-yespunks-app my-project
```

---

# YesPunks API

Base URL:

```
https://api.yespunks.xyz
```

Public endpoints:

```
/api/health
/api/collection

/api/yespunks/:id
/api/yespunks/:id/pixels
/api/yespunks/:id/svg

/api/punks/:id/attributes
/api/punks/:id/pixels
```

Example request:

```
GET /api/yespunks/3083/pixels
```

Example response:

```json
{
  "w": 24,
  "h": 24,
  "palette": ["#fbfbfb", "#12ab34"],
  "idx": [-1, -1, 0, 1]
}
```

Rate limit:

```
60 requests / 60 seconds / IP
```

Formats:

- JSON
- SVG

---

# What You Can Build

Builders have already started experimenting with:

- punk explorers
- visualizers
- mint interfaces
- generative art systems
- games
- bots
- research tools

The API exposes two layers:

1. **Original CryptoPunks data**
2. **YesPunks transformation layer**

---

# Example Usage

Fetch a YesPunk:

```javascript
fetch("https://api.yespunks.xyz/api/yespunks/3083")
```

Load pixel data:

```javascript
fetch("https://api.yespunks.xyz/api/yespunks/3083/pixels")
```

You can then render the SVG locally.

---

# Builder Rewards

YesPunks actively supports builders.

Selected projects receive **YesPunks allocations from the game reserve**.

Projects are evaluated based on:

- originality
- usefulness
- technical execution
- contribution to the ecosystem

---

# Ecosystem

```
yespunks.xyz
api.yespunks.xyz

github.com/yespunks
├ yespunks-starter
└ create-yespunks-app
```

This is how **open builder ecosystems begin**.

---


# Links

Website  
https://yespunks.xyz

API  
https://api.yespunks.xyz

GitHub  
https://github.com/yespunks