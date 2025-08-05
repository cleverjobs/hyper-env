import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { Note } from '../../models/note';
import { NotesService } from '../../services/notes';
import { ConfirmDeleteDialogComponent, ConfirmDeleteData } from '../confirm-delete-dialog/confirm-delete-dialog.component';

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
  editingNote: Note | null = null;
  
  constructor(
    private notesService: NotesService,
    private dialog: MatDialog
  ) { }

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

  editNote(note: Note) {
    this.editingNote = { ...note };
  }

  updateNote() {
    if (this.editingNote) {
      const { id, title, content } = this.editingNote;
      this.notesService.updateNote(id, { title, content }).subscribe(updated => {
        const index = this.notes.findIndex(n => n.id === id);
        if (index !== -1) {
          this.notes[index] = updated;
        }
        this.editingNote = null;
      });
    }
  }

  cancelEdit() {
    this.editingNote = null;
  }

  deleteNote(note: Note) {
    const dialogData: ConfirmDeleteData = {
      title: 'Delete Note',
      message: 'Are you sure you want to delete this note?',
      itemName: note.title
    };

    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      width: '450px',
      maxWidth: '95vw',
      data: dialogData,
      disableClose: true,
      autoFocus: false,
      restoreFocus: false,
      panelClass: 'custom-dialog-container',
      hasBackdrop: true,
      backdropClass: 'custom-backdrop'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.notesService.deleteNote(note.id).subscribe({
          next: () => {
            this.notes = this.notes.filter(n => n.id !== note.id);
          },
          error: (error) => {
            console.error('Error deleting note:', error);
            // You could show a snackbar or toast message here
          }
        });
      }
    });
  }

  isEditing(note: Note): boolean {
    return this.editingNote?.id === note.id;
  }

  trackByFn(index: number, item: Note): number {
    return item.id;
  }
}


