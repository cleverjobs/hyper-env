import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Note } from '../../models/note';
import { NotesService } from '../../services/notes';

@Component({
  selector: 'app-notes',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
  ],
  templateUrl: './notes.html',
  styleUrl: './notes.scss'
})
export class NotesComponent implements OnInit {
  notes: Note[] = [];
  newTitle = '';
  newContent = '';
  
  constructor(private notesService: NotesService) { }

  ngOnInit() {
    this.notesService.getNotes().subscribe(data => this.notes = data);
  }

  addNote() {
    const noteToAdd = { title: this.newTitle, content: this.newContent };
    this.notesService.createNote(noteToAdd).subscribe(created => {
      this.notes.push(created);
      this.newTitle = '';
      this.newContent = '';
    });
  }

  trackByFn(index: number, item: Note): number {
    return item.id;
  }
}


