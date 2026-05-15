    import { useParams, useNavigate } from 'react-router-dom'
    import tours from '../data/tours'

    function TourDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const tour = tours.find(t => t.id === parseInt(id))

    if (!tour) {
        return (
        <div style={{ padding: '48px', textAlign: 'center' }}>
            <h2>Tour not found</h2>
            <button onClick={() => navigate('/tours')}>Back to Tours</button>
        </div>
        )
    }

    return (
        <div style={styles.page}>
        <button style={styles.back} onClick={() => navigate('/tours')}>
            ← Back to Tours
        </button>

        <img src={tour.image} alt={tour.name} style={styles.image} />

        <div style={styles.content}>
            <h1 style={styles.title}>{tour.name}</h1>

            <div style={styles.tags}>
            <span style={styles.tag}>📍 {tour.region}</span>
            <span style={styles.tag}>⏱ {tour.duration}</span>
            <span style={styles.tag}>🏃 {tour.activity}</span>
            </div>

            <p style={styles.desc}>{tour.fullDescription}</p>

            <div style={styles.priceRow}>
            <span style={styles.price}>From ${tour.price}</span>
            <span style={styles.note}>Per person</span>
            </div>
        </div>
        </div>
    )
    }

    const styles = {
    page: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '32px 24px',
    },
    back: {
        background: 'none',
        border: 'none',
        fontSize: '15px',
        cursor: 'pointer',
        color: '#333',
        marginBottom: '24px',
        padding: 0,
    },
    image: {
        width: '100%',
        height: '360px',
        objectFit: 'cover',
        borderRadius: '12px',
        marginBottom: '28px',
    },
    content: {
        padding: '0 4px',
    },
    title: {
        fontSize: '32px',
        marginBottom: '16px',
    },
    tags: {
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginBottom: '24px',
    },
    tag: {
        backgroundColor: '#f0f0f0',
        padding: '6px 14px',
        borderRadius: '20px',
        fontSize: '14px',
        color: '#444',
    },
    desc: {
        fontSize: '16px',
        lineHeight: '1.8',
        color: '#444',
        marginBottom: '32px',
    },
    priceRow: {
        display: 'flex',
        alignItems: 'baseline',
        gap: '12px',
        backgroundColor: '#f9f9f9',
        padding: '20px',
        borderRadius: '12px',
    },
    price: {
        fontSize: '28px',
        fontWeight: 'bold',
    },
    note: {
        fontSize: '14px',
        color: '#888',
    }
    }

    export default TourDetail