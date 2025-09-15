###  Project Overview

* This project, **Hotel Offer Orchestrator**, aggregates hotel offers from different suppliers.
* It removes duplicate offers and picks the cheapest one available.
* Built using Node.js,Redis, and Temporal for orchestrating the workflow.
* Everything runs inside Docker for easy setup and consistency.

-----------------------------------------------------

###  Key Features

* Mocked APIs for hotel suppliers
* Smart deduplication and cheapest offer selection
* Caching and filtering with Redis
* Workflow orchestration using Temporal
* Dockerized environment for quick deployment

-----------------------------------------

###  Prerequisites

Make sure you have these tools installed:

* Docker and Docker Compose
* Node.js (v18 or higher) and npm
* Git

----------------------------------------------

###  Setup Instructions

1. **Clone the Repository**

   ```bash
   git clone https://github.com/your-username/hotel-offer-orchestrator.git  
   cd hotel-offer-orchestrator  
   ```

2. **Add Environment Variables**
   Create a `.env` file in the root directory with the following content:

   ```env
   PORT=3000  
   REDIS_HOST=redis  
   REDIS_PORT=6379  
   TEMPORAL_ADDRESS=temporal:7233  
   ```

3. **Build and Start Services**
   Run this command to build and start everything:

   ```bash
   docker-compose up -d --build  
   ```

   This will start:

   * Express API (on port 3000)
   * Redis (on port 6379)
   * Temporal Server (on port 7233)

4. **Start the Temporal Worker**
   In a new terminal window, run:

   ```bash
   docker exec -it hotel-app npm run worker  
   ```

---

### 🔹 Testing the API

* **Check API health:**

  ```bash
  curl http://localhost:3000/health  
  ```

* **Get hotels by city:**

  ```bash
  curl "http://localhost:3000/api/hotels?city=delhi"  
  ```

* **Filter by price range:**

  ```bash
  curl "http://localhost:3000/api/hotels?city=delhi&minPrice=5000&maxPrice=6000"  
  ```

---

### 🔹 Postman Testing

Use the included `postman_collection.json` to test these scenarios:

* ✅ Valid city with overlapping hotel offers
* ✅ City with no hotel results
* ✅ Simulating a supplier being down (optional)

---

### 🔹 Stopping the Services

To shut everything down cleanly:

```bash
docker-compose down  
```

# Hoteloffer-project
