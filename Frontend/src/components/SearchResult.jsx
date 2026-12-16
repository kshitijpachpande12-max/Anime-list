import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
import { PlusIcon, Sparkles } from 'lucide-react';

const SearchResult = ({ anime }) => {
    const [display, setDisplay] = useState(false);
    const [rating, setRating] = useState();

    const navigate = useNavigate();
    const title = anime.attributes.titles?.en || anime.attributes.canonicalTitle;

    const handleAdd = async () => {
        try {
            await api.post("/Anime-list", {
                title,
                synopsis: anime.attributes.synopsis,
                img: anime.attributes.posterImage.medium,
                rating: rating
            })
            toast.success("Added");
            navigate("/");
        } catch (error) {
            toast.error("Error adding anime");
            console.log(error);
        }
    }

    const handleWatchlist = async () => {
        try {
            await api.post("/Anime-list/watchlist", {
                title,
                synopsis: anime.attributes.synopsis,
                img: anime.attributes.posterImage.medium,
                rating: rating
            })
            toast.success("Added");
        } catch (error) {
            toast.error("Error adding anime");
            console.log(error);
        }
    }

    return (
        <article className='anime-card'>
            <div className='anime-media'>
                <img src={anime.attributes.posterImage.medium} alt={title} className='aspect-[4/5]' />
            </div>
            <div className='anime-body'>
                <h3 className='anime-title'>{title}</h3>
                <p className='anime-synopsis'>{anime.attributes.synopsis}</p>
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
                        <button type='button' className='btn btn-primary' onClick={handleAdd}>Rate</button>
                    </div>
                )}
                <button type='button' className='btn btn-quiet' onClick={handleWatchlist}>
                    <Sparkles className='size-4' aria-hidden='true' />
                    Add to watchlist
                </button>
            </div>
        </article>
    )
}

export default SearchResult
