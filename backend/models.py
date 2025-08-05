# models.py
from sqlalchemy import Column, Integer, String, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql://notes_user:notes_pass@localhost:5432/notes_db"
engine = create_engine(DATABASE_URL, echo=True)  # echo=True for SQL logs

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()

class Note(Base):
    __tablename__ = "notes"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(String)

# Create tables in the database (Notes table) if they don't exist
Base.metadata.create_all(bind=engine)
