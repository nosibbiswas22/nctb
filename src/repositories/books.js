// Only this folder reads data files. To add a database, change these functions and keep their return shapes.
import records from '@/data/books.json';
import { createBook } from '@/models/book';

export const getBooks = async () => records.map(createBook);
export const findBookById = async (id) => (await getBooks()).find((book) => book.id === id);
