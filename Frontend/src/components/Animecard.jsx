import React from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router';
import { Star, Trash2Icon } from 'lucide-react';

const Animecard = ({ anime, setAnimes }) => {
    const HandleDelete = async (e, id) => {
        e.preventDefault();
        if (!window.confirm("Are you sure you want to remove this anime from your list")) return;
        try {
            await api.delete(`Anime-list/${id}`);
            setAnimes((prev) => prev.filter((anime) => anime._id !== id));
            toast.success("Anime removed from the list");
        } catch (error) {
            toast.error("Failed to remove Anime");
            console.error(error);
        }
    }

    return (
        <article className='anime-card'>
            <Link to={`/anime/${anime._id}`} className='contents' aria-label={`Open ${anime.title}`}>
                <div className='anime-media'>
                    <img src={anime.img} alt={anime.title} className='aspect-[4/5]' />
                </div>
                <div className='anime-body'>
                    <h3 className='anime-title'>{anime.title}</h3>
                    <p className='anime-synopsis'>{anime.synopsis}</p>
                </div>
            </Link>
            <div className='anime-meta px-[22px] pb-[22px]'>
                <span className='rating'>
                    <Star className='size-4' fill='currentColor' aria-hidden='true' />
                    <span>{anime.rating}</span>
                </span>
                <button
                    type='button'
                    className='btn btn-danger'
                    aria-label={`Remove ${anime.title} from your list`}
                    onClick={(e) => HandleDelete(e, anime._id)}
                >
                    <Trash2Icon className='size-4' aria-hidden='true' />
                </button>
            </div>
        </article>
    )
}

export default Animecard
