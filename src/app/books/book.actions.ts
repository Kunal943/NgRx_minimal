import { createAction, props } from "@ngrx/store";
import { Book } from "../model/book";

export const AddBook = createAction(
    "[Book List] Add Book",
    props<Book>()
);

export const AddBookSuccess = createAction(
    "[Book List] Add Book Success",
    props<Book>()
);

export const AddBookFailure = createAction(
    "[Book List] Add Book Failure",
    props<{error: any}>()
);

export const RemoveBook = createAction(
    "[Book List] Remove Book",
    props<{bookId: string}>()
);