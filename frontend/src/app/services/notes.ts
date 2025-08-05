// notes.service.ts (simplified)
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Note } from '../models/note';

@Injectable({ providedIn: 'root' })
export class NotesService {
  private API_BASE = 'http://localhost:8000';  // base URL of FastAPI

  constructor(private http: HttpClient) { }

  getNotes(): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.API_BASE}/notes/`);
  }

  createNote(note: Omit<Note, 'id'>): Observable<Note> {
    return this.http.post<Note>(`${this.API_BASE}/notes/`, note);
  }

  updateNote(id: number, note: Omit<Note, 'id'>): Observable<Note> {
    return this.http.put<Note>(`${this.API_BASE}/notes/${id}`, note);
  }

  deleteNote(id: number): Observable<any> {
    return this.http.delete(`${this.API_BASE}/notes/${id}`);
  }
}
