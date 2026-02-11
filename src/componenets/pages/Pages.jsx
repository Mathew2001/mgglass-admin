import { useSelector } from 'react-redux';
import PageCard from '../cards/PageCard';


const Pages = () => {

  const { pages } = useSelector((state) => state.pageReducer);
  if (!pages) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      {pages.length > 0 ? (
        pages.map((page) => (
          <PageCard key={page._id} page={page}/>
        ))
      ) : (
        <div>No pages found</div>
      )}
    </div>
  )
}

export default Pages;