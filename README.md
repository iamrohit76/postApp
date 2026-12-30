# postApp

Share an image with a caption and browse posts in a shared feed. The React client sends the image to an Express API, which uploads it to ImageKit and saves the image URL and caption in MongoDB.

## Run locally

You need Node.js 22.12 or newer with npm, a running MongoDB instance or Atlas cluster, and an ImageKit account with a private API key.

### 1. Clone the repository

~~~sh
git clone https://github.com/iamrohit76/postApp.git
cd postApp
~~~

### 2. Configure the backend

Create `Backend/.env` with these two variables. Replace the example key with your ImageKit private key. For Atlas, replace the local MongoDB URL with your cluster connection string.

~~~dotenv
MONGODB_URL=mongodb://127.0.0.1:27017/postapp
IMAGEKIT_PRIVATE_KEY=replace_with_your_private_key
~~~

Keep credentials in the backend only. Git ignores `.env` files.

### 3. Start the API

From the repository root, run the following commands in one terminal.

~~~sh
cd Backend
npm ci
node server.js
~~~

Wait for `Database Successfully Connected`. The API listens on `http://localhost:3000`.

### 4. Start the frontend

Open a second terminal at the repository root.

~~~sh
cd Frontend
npm ci
npm run dev
~~~

Use the local address printed by Vite. The links below assume port 5173.

| Page | What to do |
| --- | --- |
| [Create post](http://localhost:5173/create-post) | Choose an image, enter a caption, and click **Submit**. |
| [Feed](http://localhost:5173/feed) or [Home](http://localhost:5173/) | Browse saved images and captions. |

The form logs the server response in the browser console and stays on the same page. After a successful upload, open the feed to see your post.

## API

| Method | Path | Input | Response |
| --- | --- | --- | --- |
| POST | `/create-post` | Multipart form with `image` (file) and `caption` (text) | `201` with the saved document in `post` |
| GET | `/posts` | None | `200` with an array in `post`, or `404` with an empty array when no posts exist |

To check the API independently, run these commands from a folder containing an image named `photo.jpg`. The first command uploads a real image and creates a database record. In Windows PowerShell, use `curl.exe` for both commands.

~~~sh
curl -F "image=@photo.jpg" -F "caption=My first post" http://localhost:3000/create-post
curl http://localhost:3000/posts
~~~

## Project guide

| File | Responsibility |
| --- | --- |
| `Frontend/src/App.jsx` | React Router routes for the feed and upload form |
| `Frontend/src/pages/CreatePost.jsx` | Builds FormData and submits it with Axios |
| `Frontend/src/pages/Feed.jsx` | Fetches posts and renders image cards |
| `Backend/server.js` | Starts the database connection and HTTP server |
| `Backend/src/app.js` | Defines Express routes and handles in-memory uploads with Multer |
| `Backend/src/db/db.js` | Connects to MongoDB through Mongoose |
| `Backend/src/models/post.model.js` | Defines the image URL and caption fields |
| `Backend/src/services/storage.service.js` | Uploads image data to ImageKit |

From `Frontend/`, run `npm run lint` to check the client, `npm run build` to generate `dist/`, and `npm run preview` to preview the build locally.

## Current limitations

- The feed starts with sample posts. They can remain visible when the database is empty or the API request fails.
- The feed requests posts after every render. Successful responses update state and can trigger repeated requests.
- Both pages use a fixed API address of `http://localhost:3000`. Update the Axios URLs in both page components if the API runs elsewhere.
- The API has no authentication or upload size limit. Add access controls, file validation, and upload limits before exposing it publicly.
