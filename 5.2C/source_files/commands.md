# 5.2C Commands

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

Check the API:

```bash
curl -s http://localhost:3000/api/books
curl -s http://localhost:3000/api/books/b1
```

Check the seeded data:

```bash
mongosh booksDB --eval 'db.books.find({}, { _id: 0, id: 1, title: 1, price: 1 })'
```
