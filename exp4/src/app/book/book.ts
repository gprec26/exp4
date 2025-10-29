import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book.html',
  styleUrls: ['./book.css']
})
export class Book{
  name = '';
  persons = 1;
  destination = '';
  submitted = false;

  onSubmit() {
    this.submitted = true;
  }
}
