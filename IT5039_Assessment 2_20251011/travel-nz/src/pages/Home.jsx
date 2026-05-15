    import { useNavigate } from 'react-router-dom'
    import TourCard from '../components/TourCard'
    import tours from '../data/tours'

    function Home() {
    const navigate = useNavigate()
    const featured = tours.slice(0, 3)

    return (
        <div>
        {/* Hero Section */}
        <div style={styles.hero}>
            <h1 style={styles.heroTitle}>Discover New Zealand with Travel NZ</h1>
            <button style={styles.heroBtn} onClick={() => navigate('/tours')}>
            Explore Tours
            </button>
        </div>

        {/* About Section */}
        <div style={styles.section}>
            <h2 style={styles.sectionTitle}>About Us</h2>
            <p style={styles.aboutText}>
            Welcome to Travel NZ, your premier destination for exploring the breathtaking
            landscapes and rich culture of New Zealand. We specialize in creating unforgettable
            experiences that showcase the best of Aotearoa, from the majestic fjords of Milford
            Sound to the geothermal wonders of Rotorua. Our expert guides and carefully curated
            tours ensure that every journey with us becomes a cherished memory.
            </p>
        </div>

        {/* Featured Tours */}
        <div style={styles.section}>
            <h2 style={{ ...styles.sectionTitle, textAlign: 'center' }}>Featured Tours</h2>
            <div style={styles.grid}>
            {featured.map(tour => (
                <TourCard key={tour.id} tour={tour} />
            ))}
            </div>
        </div>
        </div>
    )
    }

    const styles = {
    hero: {
        backgroundImage: 'url(https://images.unsplash.com/photo-1469521669194-babb45599def?w=1400)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '420px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '24px',
    },
    heroTitle: {
        color: '#fff',
        fontSize: '36px',
        textAlign: 'center',
        padding: '0 20px',
        textShadow: '0 2px 8px rgba(0,0,0,0.6)',
    },
    heroBtn: {
        padding: '12px 28px',
        borderRadius: '24px',
        border: '2px solid #fff',
        background: 'rgba(255,255,255,0.15)',
        color: '#fff',
        fontSize: '15px',
        cursor: 'pointer',
    },
    section: {
        maxWidth: '960px',
        margin: '0 auto',
        padding: '48px 24px',
    },
    sectionTitle: {
        fontSize: '28px',
        marginBottom: '20px',
    },
    aboutText: {
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#444',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '24px',
        marginTop: '24px',
    }
    }

    export default Home