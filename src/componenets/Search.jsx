import React, { useState, useEffect } from 'react'
import ReviewCard from './reviews/ReviewCard'
import MeklahonCard from './mecklahons/MeklahonCard'
import MakotCard from './makot/MakotCard'
import PergolaCard from './pergolas/PergolaCard'
import ContactUsCard from './contact-us/ContactUsCard'
import LanguageInputDetector from './inputs/LanguageInputDetector'
import SwiperItems from './SwiperItems'

const Search = ({ data, searchBy, cardComponent }) => {
  const [search, setSearch] = useState('')
  const [filteredData, setFilteredData] = useState([])
  const [language, setLanguage] = useState('unknown')

  useEffect(() => {
    setLanguage(LanguageInputDetector(search))
  }, [search])

  useEffect(() => {
    if (search.trim() === '' || language == 'unknown') {
      setFilteredData([])
    } else {
      if (cardComponent !== "ReviewCard" && cardComponent !== "ContactUsCard") {
        if (language == 'he') {
          setFilteredData(data.filter((d) => d[searchBy]?.he?.includes(search)))
        } else {
          setFilteredData(data.filter((d) => d[searchBy]?.en?.toLowerCase().includes(search.toLowerCase())))
        }
      } else {
        setFilteredData(data.filter((d) => d[searchBy]?.includes(search)))
      }
    }
  }, [search, data, language])


  return (
    <div className="m-2">
      <input id="search" type="text" placeholder="חיפוש" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="container">
        {search && filteredData.length === 0 && (
          <div className="mx-2">
            <p>לא נמצאו תוצאות</p>
          </div>
        )}
        <SwiperItems items={filteredData} renderItems={(item, index) => (
          <>
            {cardComponent == "ReviewCard" ? (
              <ReviewCard key={item._id} userName={item.userName} rating={item.rating} content={item.content} isApproved={item.isApproved} id={item._id} />
            ) : cardComponent == "MeklahonCard" ? (
              <MeklahonCard key={item._id} name={item.name[language]} description={item.description[language]} imageGallery={item.imageGallery} id={item._id} />
            ) : cardComponent == "MakotCard" ? (
              <MakotCard key={item._id} name={item.name[language]} description={item.description[language]} imageGallery={item.imageGallery} id={item._id} />
            ) : cardComponent == "PergolaCard" ? (
              <PergolaCard key={item._id} name={item.name[language]} description={item.description[language]} imageGallery={item.imageGallery} id={item._id} />
            ) : cardComponent == "ContactUsCard" ? (
              <ContactUsCard key={item._id} name={item.name} email={item.email} message={item.message} id={item._id} />
            ) : null}
          </>
        )} />
      </div>
    </div>
  )
}

export default Search