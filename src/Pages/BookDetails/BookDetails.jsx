import React from 'react';
import { useLoaderData, useParams } from 'react-router';

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
    const {id} = useParams()
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === Number(id))
     const { bookName, image } = singleBook || {}

     const handleReadBook = id => {

         
        
        console.log(id)
     }


    return (
        <section className='max-w-[1171px] mx-auto'>
            <div className='w-2/3 mx-auto'>
                <img className='w-24' src={image} alt="" />
                <p>{bookName}</p>

                <button onClick={() => handleReadBook(id)}>Add To Read</button>
            </div>
        </section>
    );
};

export default BookDetails;