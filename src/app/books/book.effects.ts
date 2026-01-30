import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { BookService } from "./book.service";
import * as bookActions from "./book.actions";
import { mergeMap } from "rxjs/internal/operators/mergeMap";
import { catchError, map, of } from "rxjs";


@Injectable({
  providedIn: 'root'
})
export class BookEffects {
    private actions$ = inject(Actions);
    private bookService = inject(BookService);

    addBook$ = createEffect(() => 
        this.actions$.pipe(
            ofType(bookActions.AddBook),
            mergeMap((action) => this.bookService.addBook(action)
                .pipe(
                    map(book => bookActions.AddBookSuccess(book) ),
                    catchError((error) => of(bookActions.AddBookFailure({error})))
                )
            )
        )
    );
   
}