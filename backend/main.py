# main.py
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas
from models import SessionLocal, engine

# Make sure the database tables are created
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Enable CORS for the Angular frontend (running on localhost:4200)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],  # Angular dev server origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get DB session per request
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/notes/", response_model=schemas.Note)
def create_note(note_in: schemas.NoteCreate, db: Session = Depends(get_db)):
    # Create a new Note record
    db_note = models.Note(title=note_in.title, content=note_in.content)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)  # get the generated ID
    return db_note

@app.get("/notes/", response_model=list[schemas.Note])
def read_notes(db: Session = Depends(get_db)):
    # Retrieve all notes
    notes = db.query(models.Note).all()
    return notes

@app.get("/notes/{note_id}", response_model=schemas.Note)
def read_note(note_id: int, db: Session = Depends(get_db)):
    note = db.query(models.Note).filter(models.Note.id == note_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note

@app.put("/notes/{note_id}", response_model=schemas.Note)
def update_note(note_id: int, note_in: schemas.NoteCreate, db: Session = Depends(get_db)):
    note = db.query(models.Note).filter(models.Note.id == note_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    # Update fields
    note.title = note_in.title
    note.content = note_in.content
    db.commit()
    db.refresh(note)
    return note

@app.delete("/notes/{note_id}")
def delete_note(note_id: int, db: Session = Depends(get_db)):
    note = db.query(models.Note).filter(models.Note.id == note_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    db.delete(note)
    db.commit()
    return {"detail": f"Note {note_id} deleted successfully"}
