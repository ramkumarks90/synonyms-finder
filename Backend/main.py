from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
from google.genai import types
from dotenv import load_dotenv
import json
import os

app = FastAPI()

load_dotenv()

# Mobile app connect aaga CORS allow pannanum
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Unga Gemini API Key inga set pannunga (or environment variable-la)
client = genai.Client()

class WordRequest(BaseModel):
    word: str

class SynonymResponse(BaseModel):
    common: list[str]
    advanced: list[str]

@app.post("/synonyms", response_model=SynonymResponse)
async def get_synonyms(request: WordRequest):
    word = request.word.strip()
    if not word:
        raise HTTPException(status_code=400, detail="Word cannot be empty")

    prompt = f"""
    Give me synonyms for the English word: "{word}".
    Categorize them strictly into two lists:
    1. common: 4 to 6 everyday words used in normal conversation.
    2. advanced: 4 to 6 formal, professional, or advanced vocabulary words.
    """

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=SynonymResponse,
                temperature=0.3,
            ),
        )
        data = json.loads(response.text)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))