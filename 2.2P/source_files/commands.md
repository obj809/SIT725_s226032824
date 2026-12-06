# 2.2P Commands

## Run

From this folder:

```bash
npm install
npm start
```

Open http://localhost:3000

## Test the endpoints

```bash
curl "http://localhost:3000/add?a=5&b=3"

curl -X POST http://localhost:3000/add \
  -H "Content-Type: application/json" \
  -d '{"a": 5, "b": 3}'
```
