from fastapi import FastAPI
import subprocess

app = FastAPI(title="GDGOC AI Backend")

@app.post("/ai/summarize")
def summarize():
    result = subprocess.run(
        ["bun", "run", "src/GDGOC.ts"],
        capture_output=True,
        text=True,
        cwd="."
    )
    if result.returncode != 0:
        return {"error": result.stderr}
    return {"output": result.stdout.strip()}