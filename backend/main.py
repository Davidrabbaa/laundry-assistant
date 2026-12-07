from fastapi import FastAPI

app = FastAPI(title="Laundry Assistant API")


@app.get("/health")
def health():
    return {"status": "ok"}