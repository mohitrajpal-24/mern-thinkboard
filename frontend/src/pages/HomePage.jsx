import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import RateLimitedUi from '../components/RateLimitedUi.jsx';
import api from '../lib/axios.js';
import { toast } from 'react-hot-toast';
import NoteCard from '../components/NoteCard.jsx';
import NotesNotFound from '../components/NotesNotFound.jsx';
const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get('/notes');
                console.log(res.data);
                setNotes(res.data);
                setIsRateLimited(false);
                
                
            } catch (error) {
                console.error('Error fetching notes:', error);
                if(error.response.status === 429) {
                    setIsRateLimited(true);
                } else {
                    toast.error("Failed to fetch notes");
                }
            } finally {
                setLoading(false);
            }
        }
        fetchNotes();
    }, []);
  return (
      <div className='min-h-screen'>
          
          <Navbar />
          {isRateLimited && <RateLimitedUi />}
          <div className="p-4 mx-auto mt-6 max-w-7xl">
              {loading && <div className='py-10 text-center text-primary'>loading notes...</div>}
              
              {notes.length === 0 && !isRateLimited && <NotesNotFound />}

              {notes.length > 0 && !isRateLimited && (
                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                  {notes.map(note => (
                    <NoteCard key={note._id} note={note} setNotes ={setNotes} />
                  ))}
                </div>
              )}
          </div>
    </div>
  )
}

export default HomePage