# Mini Image Gallery

Hey! This is a straightforward image gallery app I built where you can upload photos and see them displayed in a nice grid. Nothing fancy, but it gets the job done.

## What it does

You can upload images (JPEGs or PNGs) one at a time, and they'll show up instantly in the gallery. There's a progress bar so you know how the upload's going, and you can delete any image with a single click. Everything's stored in the server's memory, so it's super fast but won't persist between restarts.

## What I used

I went with Node.js and Express for the backend since it's quick to set up and handles file uploads well with Multer. The frontend is React because, honestly, it makes building interactive UIs pretty painless. Used CSS Grid for the layout - works great for responsive image galleries.

## Getting started

You'll need Node.js installed (version 14 or newer should work fine).

### Running the backend

Open a terminal and run:
```bash
cd backend
npm install
npm start
```

The server will fire up on port 5000. If you're actively developing and want auto-restart, use `npm run dev` instead.

### Running the frontend

In another terminal:
```bash
cd frontend
npm install
npm start
```

This starts the React dev server on port 3000 and should open your browser automatically. If it doesn't, just go to `http://localhost:3000`.

## How to use it

Pretty simple - make sure both the backend and frontend are running. Click the green "Upload Image" button, pick a photo from your computer (has to be under 3MB), and watch it upload. Your image will pop up in the gallery grid below. Don't like an image? Hit the delete button on it.

## API stuff (if you're curious)

The backend exposes a few endpoints:

**POST /upload** - Send an image here and it'll store it in memory. Returns the image details with an ID.

**GET /images** - Gets a list of all uploaded images (just the metadata, not the actual files).

**GET /images/:id** - Fetches the actual image file for displaying.

**DELETE /images/:id** - Removes an image from memory.

The server validates that files are actually images (JPEG or PNG) and under 3MB. If you try uploading something else, it'll reject it.

## Tests

I wrote some unit tests for the backend using Jest. Run them with:
```bash
cd backend
npm test
```

Add `--coverage` if you want to see coverage stats.

## Why I built it this way

**Memory storage instead of disk**: Keeps things simple and fast. Yeah, you lose everything on restart, but for a demo/prototype, it's perfect. A Map gives us instant lookups and deletes.

**Progress tracking**: Used XMLHttpRequest instead of fetch because fetch doesn't support upload progress events yet. Wanted users to see something happening during upload.

**Single component**: The frontend's all in one React component. For something this size, breaking it into smaller pieces felt like overkill.

**Responsive grid**: CSS Grid handles the layout with `auto-fill` and `minmax` so it adapts to different screen sizes without needing media query hell. Though I did add a couple for fine-tuning mobile.

## What's in here

```
backend/          - Express server, all the API logic lives here
  server.js       - Main server file with routes
  server.test.js  - Jest tests
  
frontend/         - React app
  src/App.js      - Main component with all the UI logic
  src/App.css     - Styling and responsive layout
```

Pretty minimal structure - didn't need to overcomplicate things.

## Known limitations

Just being upfront about what this doesn't do:
- Everything's in memory, so restart the server and your images are gone
- No login or user accounts
- Can only upload one image at a time
- No image editing or filters
- JPEG and PNG only

## What I'd add if I had more time

- Actually save images to disk or a database
- Let people upload multiple images at once
- Add some basic auth so people could have their own galleries
- Maybe compress images automatically to save space
- Drag and drop would be nice
- Some way to organize or tag images

## License

MIT - do whatever you want with it
