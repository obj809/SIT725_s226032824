# 6.1C Commands

MongoDB must be running on localhost:27017:

```bash
brew services start mongodb-community
```

From this folder:

```bash
npm install
npm run seed
npm start
```

Open http://localhost:3000

In a second terminal, from this folder, with the server running:

```bash
npm test
```

Check the API:

```bash
curl -s http://localhost:3000/api/books
curl -s http://localhost:3000/api/books/b1
```
