from fastapi import FastAPI

app = FastAPI()


@app.get("/")
@app.get("/health")
def health():
    return {"fixture": "python-3.11.11-fastapi-0.115.12", "status": "ok"}


@app.get("/error")
def fail():
    raise RuntimeError("fixture:python-3.11.11-fastapi-0.115.12:fastapi")
