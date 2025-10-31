import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
    console.log(data)
    return (
        <section className='max-w-[1171px] mx-auto py-10'>
            <h1 className='text-center text-4xl font-bold'>Books</h1>
            <Suspense fallback={<span>this is loading.....</span>}>
                <div className='grid grid-cols-3'>
                    {
                        data.map(book => <Book key={book.bookId} book={book}></Book>)
                    }
                </div>
            </Suspense>
        </section>
    );
};

export default Books;