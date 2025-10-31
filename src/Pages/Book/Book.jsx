import React from 'react';
import { FaStar } from "react-icons/fa6";
import { Link } from 'react-router';

const Book = ({book}) => {
    const {bookId, bookName, author, image, review, rating, category, tags, totalPages, yearOfPublishing, publisher} = book
    return (
       <Link to={`/bookDetails/${bookId}`}>
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img
                className='w-16'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{bookName}</h2>
                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                <div className='flex'>
                    <FaStar /> {rating}
                </div>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                </div>
            </div>
        </div>
       </Link>
    );
};

export default Book;