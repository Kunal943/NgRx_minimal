import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Book } from '../model/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {

  constructor() {}

  addBook(book: Book): Observable<Book> {
    return of(book);
  }
  
}
