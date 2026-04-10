import { useState, useMemo } from 'react'

const venues = [
  { venue: "18 Knots Rooftop Bar", location: "Perth", rating: 4.2, reviews: 507 },
  { venue: "4 Mates Bar & Grill - Mt Lawley", location: "Mount Lawley", rating: 4.3, reviews: 89 },
  { venue: "857 Dumplings Plus", location: "East Victoria Park", rating: 4.1, reviews: 475 },
  { venue: "9Mary's", location: "Perth", rating: 3.9, reviews: 417 },
  { venue: "Ambassador Bar", location: "Northbridge", rating: 5, reviews: 42 },
  { venue: "Amici Miei Non Solo Pizza", location: "Carlisle", rating: 4.2, reviews: 568 },
  { venue: "Anaya - Perth", location: "Perth", rating: 4.3, reviews: 125 },
  { venue: "Argyle Bar & Restaurant", location: "Perth", rating: 4.6, reviews: 406 },
  { venue: "Arigato Sando", location: "Perth", rating: 4, reviews: 43 },
  { venue: "Artrogers Cafe & Bistro", location: "Perth", rating: 5, reviews: 6 },
  { venue: "Authentic Bites Dumpling House - Northbridge", location: "Perth", rating: 4.4, reviews: 1446 },
  { venue: "BamBamBoo - CBD", location: "Perth", rating: 4.3, reviews: 1411 },
  { venue: "Bangkok Brothers - Northbridge", location: "Northbridge", rating: 4.2, reviews: 1684 },
  { venue: "Bao Lab", location: "East Victoria Park", rating: 4.5, reviews: 178 },
  { venue: "Bark", location: "Subiaco", rating: 4.5, reviews: 428 },
  { venue: "Blue Elephant Thai Kitchen", location: "Mount Lawley", rating: 4.5, reviews: 39 },
  { venue: "Bodega", location: "Scarborough", rating: 4.3, reviews: 109 },
  { venue: "Boss Burgers", location: "Victoria Park", rating: 4.5, reviews: 284 },
  { venue: "Brazilian Steak House", location: "Perth", rating: 4.9, reviews: 206 },
  { venue: "Burger Village", location: "Victoria Park", rating: 4.6, reviews: 494 },
  { venue: "Burgers & Biryani", location: "Subiaco", rating: 4.8, reviews: 323 },
  { venue: "Buteko - Brazilian Restaurant", location: "Scarborough", rating: 4.4, reviews: 787 },
  { venue: "Cafe Pastel", location: "Northbridge", rating: 4.6, reviews: 392 },
  { venue: "Cafe PIZZ by Pizzaca", location: "Scarborough", rating: 4.3, reviews: 480 },
  { venue: "Catalano's", location: "Victoria Park", rating: 4.2, reviews: 1990 },
  { venue: "Charcoal Loco", location: "Mount Lawley", rating: 4.4, reviews: 453 },
  { venue: "Charlie Boy Coffee", location: "Northbridge", rating: 4.9, reviews: 199 },
  { venue: "China Bar - Northbridge", location: "Northbridge", rating: 3.9, reviews: 485 },
  { venue: "Chuonkin Thai", location: "Perth", rating: 4.5, reviews: 398 },
  { venue: "Chutney Mary's", location: "Subiaco", rating: 4.3, reviews: 489 },
  { venue: "Claypot Indian Restaurant & Bar", location: "Mount Lawley", rating: 4.5, reviews: 142 },
  { venue: "Colaba Social", location: "East Victoria Park", rating: 4.3, reviews: 369 },
  { venue: "Criniti's - East Perth", location: "Perth", rating: 4.8, reviews: 258 },
  { venue: "Crust Pizza - Subiaco", location: "Subiaco", rating: 4, reviews: 225 },
  { venue: "Curate", location: "Northbridge", rating: 4.5, reviews: 63 },
  { venue: "Curry Pirates - Scarborough", location: "Scarborough", rating: 4.6, reviews: 354 },
  { venue: "David's Master Pot - Victoria Park", location: "East Victoria Park", rating: 4.1, reviews: 721 },
  { venue: "Dinn Thai 79", location: "Perth", rating: 4.6, reviews: 234 },
  { venue: "Do Canto Cafe", location: "Perth", rating: 4.6, reviews: 118 },
  { venue: "Don Birria", location: "Mount Lawley", rating: 4.4, reviews: 549 },
  { venue: "Esperanca Cafe", location: "Scarborough", rating: 4.8, reviews: 107 },
  { venue: "Est Home of Torung Market", location: "Perth", rating: 4.6, reviews: 247 },
  { venue: "Fat Boyz Small Bar", location: "West Perth", rating: 4.6, reviews: 303 },
  { venue: "Flame 400 Burger Cafe - Raine Square", location: "Perth", rating: 4.5, reviews: 110 },
  { venue: "Francoforte Spaghetti Bar", location: "Northbridge", rating: 4.4, reviews: 817 },
  { venue: "Gami Chicken & Beer - Northbridge", location: "Northbridge", rating: 4, reviews: 776 },
  { venue: "Gami Chicken & Beer - Perth CBD", location: "Perth", rating: 4, reviews: 776 },
  { venue: "Geprek in Perth", location: "Victoria Park", rating: 4.5, reviews: 541 },
  { venue: "Glastonbury Bar & Kitchen", location: "Northbridge", rating: 4.9, reviews: 87 },
  { venue: "Gnocchi Gnocchi Boys", location: "Scarborough", rating: 4.7, reviews: 345 },
  { venue: "Golden Sukhothai Restaurant", location: "Perth", rating: 4.6, reviews: 174 },
  { venue: "Gramercy Bar And Kitchen", location: "Perth", rating: 4, reviews: 587 },
  { venue: "Grilled & Co.", location: "Northbridge", rating: 4.1, reviews: 113 },
  { venue: "H.O.E Rooftop Restaurant & Bar", location: "Perth", rating: 4.3, reviews: 233 },
  { venue: "Hakata Gensuke Tonkotsu Ramen - East Victoria Park", location: "East Victoria Park", rating: 4.4, reviews: 2002 },
  { venue: "Hanabing (Korean Dessert Cafe)", location: "Perth", rating: 4.3, reviews: 706 },
  { venue: "Harvest Espresso", location: "Victoria Park", rating: 4.4, reviews: 667 },
  { venue: "Hermanos En Cantina", location: "Mount Lawley", rating: 4.3, reviews: 587 },
  { venue: "Himalayan Nepalese Restaurant & Cafe - Victoria Park", location: "Victoria Park", rating: 4.3, reviews: 873 },
  { venue: "Hiss & Smoke", location: "Perth", rating: 4.4, reviews: 698 },
  { venue: "HQ Bar & Kitchen", location: "Perth", rating: 4.4, reviews: 354 },
  { venue: "Ibby's Burgers", location: "East Victoria Park", rating: 4, reviews: 484 },
  { venue: "Il Locale Pizzeria - Scarborough", location: "Scarborough", rating: 4.2, reviews: 381 },
  { venue: "Il Locale Pizzeria - Subiaco", location: "Subiaco", rating: 4.3, reviews: 238 },
  { venue: "Italian Street Kitchen - Perth", location: "Perth", rating: 4.3, reviews: 928 },
  { venue: "Izakaya Tori - Mount Lawley", location: "Mount Lawley", rating: 4.6, reviews: 96 },
  { venue: "Izakaya Tori - Victoria Park", location: "Victoria Park", rating: 4.5, reviews: 345 },
  { venue: "Jack's Kitchen", location: "Victoria Park", rating: 4.6, reviews: 64 },
  { venue: "Johnny's Kebab Burger & Grill", location: "East Victoria Park", rating: 3.6, reviews: 1041 },
  { venue: "Jom Kopitiam - Perth", location: "Perth", rating: 4.5, reviews: 1141 },
  { venue: "Juicy Bao Bao - Northbridge", location: "Perth", rating: 4.3, reviews: 782 },
  { venue: "Juicy Bao Bao - Victoria Park", location: "East Victoria Park", rating: 4.2, reviews: 156 },
  { venue: "Kaze Bento", location: "Mount Lawley", rating: 4.3, reviews: 469 },
  { venue: "KingKong Bar & Restaurant", location: "East Victoria Park", rating: 3.7, reviews: 161 },
  { venue: "Koorak - Kings Park", location: "Kings Park", rating: 4.2, reviews: 576 },
  { venue: "La Capannina", location: "Scarborough", rating: 4.1, reviews: 1968 },
  { venue: "La-moon Thai Cuisine", location: "East Perth", rating: 4.6, reviews: 192 },
  { venue: "Lazzat Restaurant", location: "Scarborough", rating: 4, reviews: 267 },
  { venue: "Little B", location: "Mount Lawley", rating: 4.2, reviews: 540 },
  { venue: "Livid Skate Cafe - Scarborough", location: "Scarborough", rating: 4.7, reviews: 180 },
  { venue: "Lucky Canteen", location: "Perth", rating: 4.3, reviews: 160 },
  { venue: "Lucky Chans Laundry and Noodle Bar", location: "Northbridge", rating: 4, reviews: 1289 },
  { venue: "Mack Daddy's", location: "Mount Lawley", rating: 4.4, reviews: 1012 },
  { venue: "Main Street Ryu Japanese Food X Liquor", location: "Perth", rating: 4.3, reviews: 767 },
  { venue: "Mak Mak Very Thai", location: "Perth", rating: 3.7, reviews: 39 },
  { venue: "Modu Bar & Kitchen", location: "Perth", rating: 4.5, reviews: 400 },
  { venue: "MoMo Planet", location: "Victoria Park", rating: 4.4, reviews: 896 },
  { venue: "Momoto - Kings Square", location: "Perth", rating: 4.4, reviews: 251 },
  { venue: "Neon Palms", location: "Northbridge", rating: 4.3, reviews: 476 },
  { venue: "New Italian Slice Pizzeria", location: "Northbridge", rating: 4.1, reviews: 63 },
  { venue: "Northbridge Brewing Company", location: "Northbridge", rating: 4.1, reviews: 601 },
  { venue: "Pachi Pachi Modern Asian Cafe", location: "Victoria Park", rating: 4.3, reviews: 706 },
  { venue: "Peters by The Sea", location: "Scarborough", rating: 4.1, reviews: 938 },
  { venue: "Phat Brew Club", location: "West Perth", rating: 4.4, reviews: 456 },
  { venue: "Phi Yen Vietnamese Restaurant", location: "Perth", rating: 4.4, reviews: 411 },
  { venue: "Phicha Thai Bistro", location: "Northbridge", rating: 4.6, reviews: 41 },
  { venue: "Pho Nguyen - Perth", location: "East Victoria Park", rating: 3.9, reviews: 207 },
  { venue: "Phovela - QV1", location: "Perth", rating: 4.6, reviews: 125 },
  { venue: "Pitcher and Iron", location: "Subiaco", rating: 4.7, reviews: 617 },
  { venue: "Qin's Lanzhou Beef Noodle - East Victoria Park (Halal)", location: "East Victoria Park", rating: 4.7, reviews: 393 },
  { venue: "Qin's Lanzhou Beef Noodle - Northbridge", location: "Perth", rating: 4.7, reviews: 1005 },
  { venue: "Qin's Lanzhou Beef Noodle - Perth CBD", location: "Perth", rating: 4.7, reviews: 1005 },
  { venue: "Qin's Lanzhou Beef Noodle - Victoria Park", location: "East Victoria Park", rating: 4.7, reviews: 2298 },
  { venue: "Quello Bar", location: "Subiaco", rating: 4.5, reviews: 80 },
  { venue: "Raja Gurih", location: "Perth", rating: 4.8, reviews: 198 },
  { venue: "Reel Kitchen", location: "Perth", rating: 4.5, reviews: 245 },
  { venue: "Refined Rabbit", location: "East Victoria Park", rating: 3.7, reviews: 161 },
  { venue: "Ribs & Burgers - Perth", location: "Perth", rating: 4.3, reviews: 2877 },
  { venue: "RisoRiso", location: "Perth", rating: 4.8, reviews: 177 },
  { venue: "Royal Lounge Indian Restaurant", location: "Northbridge", rating: 3.6, reviews: 241 },
  { venue: "Saigon - Perth", location: "Perth", rating: 4.2, reviews: 390 },
  { venue: "Samy's Curry House", location: "East Victoria Park", rating: 4.1, reviews: 117 },
  { venue: "Sangria on Swan", location: "East Perth", rating: 4.6, reviews: 41 },
  { venue: "Sassy Cocktail Bar", location: "Perth", rating: 4.9, reviews: 251 },
  { venue: "Sebastian's Italian Cafe", location: "East Victoria Park", rating: 4.2, reviews: 1627 },
  { venue: "Sedap House Indonesian Lunch Bar", location: "Perth", rating: 5, reviews: 10 },
  { venue: "Sedap Place", location: "East Victoria Park", rating: 4, reviews: 1622 },
  { venue: "Sen5es Restaurant and Wine Bar", location: "Perth", rating: 3.9, reviews: 99 },
  { venue: "Signal House", location: "Perth", rating: 4.5, reviews: 122 },
  { venue: "Sinatra's Pizza & Pasta", location: "East Victoria Park", rating: 4, reviews: 1229 },
  { venue: "Six Senses Thai - Elizabeth Quay", location: "Perth", rating: 4.3, reviews: 1685 },
  { venue: "Sizzling Wok", location: "Subiaco", rating: 4.1, reviews: 115 },
  { venue: "SoHo Lane", location: "Mt Lawley", rating: 4.2, reviews: 412 },
  { venue: "Sonny Boy Vietnamese Kitchen", location: "Subiaco", rating: 4.6, reviews: 194 },
  { venue: "South Bird Hot Chicken", location: "Northbridge", rating: 4.2, reviews: 195 },
  { venue: "South Viet Pho - Northbridge", location: "Perth", rating: 4.6, reviews: 138 },
  { venue: "Spice Master 806 Noodle House", location: "East Victoria Park", rating: 4.2, reviews: 788 },
  { venue: "Spice Master Noodle House - Northbridge", location: "Northbridge", rating: 4.4, reviews: 271 },
  { venue: "Squires Loft - Subiaco", location: "Subiaco", rating: 4.4, reviews: 656 },
  { venue: "Street Eats Eatery - Scarborough", location: "Scarborough", rating: 3.8, reviews: 14 },
  { venue: "Street Eats Eatery Perth", location: "Perth", rating: 4.4, reviews: 845 },
  { venue: "Subiaco Bar & Bistro", location: "Subiaco", rating: 4.2, reviews: 921 },
  { venue: "Sushi Gin - Perth", location: "Perth", rating: 4, reviews: 116 },
  { venue: "Tea Garden - East Victoria Park", location: "East Victoria Park", rating: 4.5, reviews: 654 },
  { venue: "Tendon Kohaku", location: "East Victoria Park", rating: 4.2, reviews: 679 },
  { venue: "The Best Brew Bar & Kitchen", location: "Perth", rating: 3.4, reviews: 148 },
  { venue: "The Bird", location: "Northbridge", rating: 4.5, reviews: 796 },
  { venue: "The Carlisle Hotel & Distillery", location: "Carlisle", rating: 4.1, reviews: 1015 },
  { venue: "The Conservatory", location: "Perth", rating: 4, reviews: 4 },
  { venue: "The Lucky Cat", location: "Perth", rating: 4.1, reviews: 266 },
  { venue: "The Moon", location: "Perth", rating: 4.4, reviews: 1568 },
  { venue: "The Rise Cafe Bar & Restaurant", location: "Perth", rating: 4.4, reviews: 118 },
  { venue: "The Shoe Bar", location: "Perth", rating: 4.3, reviews: 1192 },
  { venue: "The Shoe Cafe", location: "Perth", rating: 4.3, reviews: 1192 },
  { venue: "The Sparrow's Nest", location: "East Victoria Park", rating: 4.2, reviews: 522 },
  { venue: "The Standard", location: "Northbridge", rating: 4.4, reviews: 1073 },
  { venue: "The Terrace Hotel", location: "Perth", rating: 4.1, reviews: 705 },
  { venue: "Tiny's", location: "Perth", rating: 4.3, reviews: 347 },
  { venue: "Tommasinos", location: "Mount Lawley", rating: 4.3, reviews: 569 },
  { venue: "Tony Roma's", location: "Perth", rating: 4.3, reviews: 1984 },
  { venue: "Vizio Pasta", location: "Perth", rating: 4.9, reviews: 138 },
  { venue: "Water Margin Chinese Restaurant", location: "Victoria Park", rating: 4.8, reviews: 1520 },
  { venue: "Willi's Pizza Bar", location: "Perth", rating: 4, reviews: 127 },
  { venue: "Winston Small Bar", location: "Northbridge", rating: 4.8, reviews: 71 },
  { venue: "Wok & Wild", location: "Perth", rating: 4.7, reviews: 81 },
  { venue: "Woodpeckers Pizza - Lathlain", location: "Lathlain", rating: 4.8, reviews: 152 },
  { venue: "Woodpeckers Woodfired Restaurant And Cafe", location: "Subiaco", rating: 4.6, reviews: 906 },
  { venue: "Xee La", location: "East Victoria Park", rating: 4.3, reviews: 54 },
  { venue: "Yip AU", location: "East Victoria Park", rating: 4.4, reviews: 567 },
  { venue: "Yum Yum Tree - Victoria Park", location: "Victoria Park", rating: 4.4, reviews: 745 },
  { venue: "Zoie Cafe", location: "Scarborough", rating: 3.7, reviews: 320 },
  { venue: "Zypher Lounge", location: "Perth", rating: 4.4, reviews: 140 },
]

const locations = [...new Set(venues.map(v => v.location))].sort()

function Stars({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.3
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="stars" title={rating.toFixed(1)}>
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(empty)}
    </span>
  )
}

export default function App() {
  const [search, setSearch] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [minRating, setMinRating] = useState('')
  const [sortKey, setSortKey] = useState('venue')
  const [sortDir, setSortDir] = useState('asc')

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir(key === 'venue' || key === 'location' ? 'asc' : 'desc')
    }
  }

  const sortArrow = (key) => {
    if (sortKey !== key) return ' ↕'
    return sortDir === 'asc' ? ' ↑' : ' ↓'
  }

  const filtered = useMemo(() => {
    let list = venues

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(v => v.venue.toLowerCase().includes(q))
    }

    if (locationFilter) {
      list = list.filter(v => v.location === locationFilter)
    }

    if (minRating) {
      const min = parseFloat(minRating)
      list = list.filter(v => v.rating >= min)
    }

    list = [...list].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'venue') cmp = a.venue.localeCompare(b.venue)
      else if (sortKey === 'location') cmp = a.location.localeCompare(b.location)
      else if (sortKey === 'rating') cmp = a.rating - b.rating
      else if (sortKey === 'reviews') cmp = a.reviews - b.reviews
      return sortDir === 'asc' ? cmp : -cmp
    })

    return list
  }, [search, locationFilter, minRating, sortKey, sortDir])

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f7; color: #1d1d1f; }
        .container { max-width: 1100px; margin: 0 auto; padding: 24px 16px; }
        h1 { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
        .subtitle { color: #6e6e73; margin-bottom: 20px; font-size: 14px; }
        .filters { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
        .filters input, .filters select { padding: 10px 14px; border: 1px solid #d2d2d7; border-radius: 10px; font-size: 14px; background: #fff; outline: none; transition: border-color 0.2s; }
        .filters input:focus, .filters select:focus { border-color: #0071e3; }
        .filters input { flex: 1; min-width: 200px; }
        table { width: 100%; border-collapse: separate; border-spacing: 0; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
        th { background: #fafafa; padding: 12px 16px; text-align: left; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; color: #6e6e73; cursor: pointer; user-select: none; white-space: nowrap; border-bottom: 1px solid #e8e8ed; }
        th:hover { color: #1d1d1f; }
        td { padding: 12px 16px; border-bottom: 1px solid #f0f0f5; font-size: 14px; }
        tr:last-child td { border-bottom: none; }
        tr:hover td { background: #f5f5f7; }
        .venue-name { font-weight: 500; }
        .location-badge { display: inline-block; padding: 3px 10px; background: #e8e8ed; border-radius: 6px; font-size: 12px; color: #1d1d1f; }
        .stars { color: #ff9500; font-size: 15px; letter-spacing: 1px; }
        .rating-num { font-weight: 600; margin-right: 6px; }
        .reviews-count { color: #6e6e73; }
        .count-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
        .count { font-size: 13px; color: #6e6e73; }
        .clear-btn { font-size: 13px; color: #0071e3; cursor: pointer; background: none; border: none; }
        .clear-btn:hover { text-decoration: underline; }
        @media (max-width: 700px) {
          .filters { flex-direction: column; }
          th, td { padding: 10px 12px; }
        }
      `}</style>
      <div className="container">
        <h1>Perth EatClub Venues</h1>
        <p className="subtitle">162 venues with Google Maps ratings</p>
        <div className="filters">
          <input
            type="text"
            placeholder="Search venues..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
            <option value="">All Locations</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
          <select value={minRating} onChange={e => setMinRating(e.target.value)}>
            <option value="">Any Rating</option>
            <option value="4.5">4.5+</option>
            <option value="4">4.0+</option>
            <option value="3.5">3.5+</option>
          </select>
        </div>
        <div className="count-bar">
          <span className="count">Showing {filtered.length} of {venues.length} venues</span>
          {(search || locationFilter || minRating) && (
            <button className="clear-btn" onClick={() => { setSearch(''); setLocationFilter(''); setMinRating(''); }}>
              Clear filters
            </button>
          )}
        </div>
        <table>
          <thead>
            <tr>
              <th onClick={() => handleSort('venue')}>Venue{sortArrow('venue')}</th>
              <th onClick={() => handleSort('location')}>Location{sortArrow('location')}</th>
              <th onClick={() => handleSort('rating')}>Rating{sortArrow('rating')}</th>
              <th onClick={() => handleSort('reviews')}>Reviews{sortArrow('reviews')}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(v => (
              <tr key={v.venue}>
                <td className="venue-name">{v.venue}</td>
                <td><span className="location-badge">{v.location}</span></td>
                <td>
                  <span className="rating-num">{v.rating.toFixed(1)}</span>
                  <Stars rating={v.rating} />
                </td>
                <td className="reviews-count">{v.reviews.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
