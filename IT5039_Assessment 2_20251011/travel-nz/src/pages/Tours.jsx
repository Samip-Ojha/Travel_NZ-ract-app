    import { useState } from 'react'
    import TourCard from '../components/TourCard'
    import tours from '../data/tours'

    function Tours() {
    const [region, setRegion] = useState('All Regions')
    const [duration, setDuration] = useState('Any Duration')
    const [activity, setActivity] = useState('All Activities')

    const filtered = tours.filter(tour => {
        const regionMatch = region === 'All Regions' || tour.region === region
        const durationMatch = duration === 'Any Duration' || tour.duration === duration
        const activityMatch = activity === 'All Activities' || tour.activity === activity
        return regionMatch && durationMatch && activityMatch
    })

    return (
        <div style={styles.page}>
        <h2 style={styles.title}>Our Tours</h2>

        {/* Filter Bar */}
        <div style={styles.filterBar}>
            <select style={styles.select} value={region} onChange={e => setRegion(e.target.value)}>
            <option>All Regions</option>
            <option>North Island</option>
            <option>South Island</option>
            </select>

            <select style={styles.select} value={duration} onChange={e => setDuration(e.target.value)}>
            <option>Any Duration</option>
            <option>1 Day</option>
            <option>2 Days</option>
            <option>3 Days</option>
            </select>

            <select style={styles.select} value={activity} onChange={e => setActivity(e.target.value)}>
            <option>All Activities</option>
            <option>Cruise</option>
            <option>Adventure</option>
            <option>Cultural</option>
            <option>Hiking</option>
            </select>
        </div>

        {/* Tour Cards */}
        {filtered.length === 0 ? (
            <p style={styles.noResults}>No tours match your filters. Try a different combination!</p>
        ) : (
            <div style={styles.grid}>
            {filtered.map(tour => (
                <TourCard key={tour.id} tour={tour} />
            ))}
            </div>
        )}
        </div>
    )
    }

    const styles = {
    page: {
        maxWidth: '960px',
        margin: '0 auto',
        padding: '48px 24px',
    },
    title: {
        fontSize: '28px',
        marginBottom: '24px',
    },
    filterBar: {
        display: 'flex',
        gap: '16px',
        flexWrap: 'wrap',
        backgroundColor: '#f5f5f5',
        padding: '16px',
        borderRadius: '12px',
        marginBottom: '32px',
    },
    select: {
        padding: '10px 16px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        cursor: 'pointer',
        backgroundColor: '#fff',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '28px',
    },
    noResults: {
        textAlign: 'center',
        color: '#888',
        fontSize: '16px',
        marginTop: '40px',
    }
    }

    export default Tours