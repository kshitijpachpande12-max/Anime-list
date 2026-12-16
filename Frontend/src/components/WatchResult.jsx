import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { PlusIcon } from 'lucide-react';

const WatchResult = ({ anime }) => {
    const [display, setDisplay] = useState(false);
    const [rating, setRating] = useState();

    const handleAdd = async (id) => {
        try {
            if (!window.confirm("Do you want to add this anime to your list")) return
            await api.post("/Anime-list", {
                title: anime.title,
                synopsis: anime.synopsis,
                img: anime.img,
                rating: rating
            })
            await api.delete(`/Anime-list/watchlist/${id}`);
            toast.success("Added");
        } catch (error) {
            toast.error("Error adding anime");
            console.log(error);
        }
    }

    return (
        <article className='anime-card'>
            <div className='anime-media'>
                <img src={anime.img} alt={anime.title} className='aspect-[4/5]' />
            </div>
            <div className='anime-body'>
                <h3 className='anime-title'>{anime.title}</h3>
                <p className='anime-synopsis'>{anime.synopsis}</p>
            </div>
            <div className='card-actions'>
                <button type='button' className='btn btn-secondary' onClick={() => setDisplay(true)}>
                    <PlusIcon className='size-4' aria-hidden='true' />
                    Add to the list
                </button>
                {display && (
                    <div className='rating-row'>
                        <input
                            type="number"
                            className='rating-input'
                            min={0}
                            max={10}
                            aria-label='Rating'
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                        />
                        <button type='button' className='btn btn-primary' onClick={() => handleAdd(anime._id)}>Rate</button>
                    </div>
                )}
            </div>
        </article>
    )
}

export default WatchResult
