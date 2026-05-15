    import { useNavigate } from 'react-router-dom'

    function TourCard({ tour }) {
    const navigate = useNavigate()

    return (
        <div style={styles.card}>
        <img src={tour.image} alt={tour.name} style={styles.image} />
        <div style={styles.body}>
            <h3 style={styles.title}>{tour.name}</h3>
            <p style={styles.desc}>{tour.description}</p>
            <div style={styles.bottom}>
            <span style={styles.price}>From ${tour.price}</span>
            <button style={styles.btn} onClick={() => navigate(`/tours/${tour.id}`)}>
                LEARN MORE
            </button>
            </div>
        </div>
        </div>
    )
    }

    const styles = {
    card: {
        border: '1px solid #eee',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    },
    image: {
        width: '100%',
        height: '220px',
        objectFit: 'cover',
    },
    body: {
        padding: '16px',
    },
    title: {
        fontSize: '18px',
        marginBottom: '8px',
    },
    desc: {
        fontSize: '14px',
        color: '#555',
        marginBottom: '16px',
    },
    bottom: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: '15px',
        color: '#333',
    },
    btn: {
        padding: '8px 20px',
        borderRadius: '20px',
        border: '2px solid #333',
        background: 'none',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 'bold',
    }
    }

    export default TourCard