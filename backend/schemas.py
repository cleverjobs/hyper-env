# schemas.py
from pydantic import BaseModel

class NoteBase(BaseModel):
    title: str
    content: str

class NoteCreate(NoteBase):
    """Schema for creating a new note (same fields as NoteBase)."""
    pass

class Note(NoteBase):
    id: int  # include ID in the response model
    class Config:
        orm_mode = True  # enables ORM model -> Pydantic conversion
