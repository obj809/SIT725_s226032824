# 4.2P Commands

Start MongoDB:

```bash
brew services start mongodb/brew/mongodb-community
```

From this folder:

```bash
npm install
npm run seed
npm start
```

Open http://localhost:3000

Check the data:

```bash
mongosh
use planetsDB
db.planets.find()
```
