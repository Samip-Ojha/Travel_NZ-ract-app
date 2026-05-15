    import { Link } from 'react-router-dom'
    import { useState } from 'react'

    function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav style={styles.nav}>
        <Link to="/" style={styles.brand}>Travel NZ</Link>

        {/* Hamburger button for mobile */}
        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
            ☰
        </button>

        {/* Desktop links */}
        <div style={styles.links}>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/tours" style={styles.link}>Tours</Link>
            <Link to="/about" style={styles.link}>About</Link>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
            <div style={styles.mobileMenu}>
            <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/tours" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Tours</Link>
            <Link to="/about" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>About</Link>
            </div>
        )}
        </nav>
    )
    }

    const styles = {
    nav: {
        backgroundColor: '#1a1a1a',
        padding: '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
    },
    brand: {
        color: '#fff',
        textDecoration: 'none',
        fontSize: '18px',
        fontWeight: 'bold',
    },
    links: {
        display: 'flex',
        gap: '32px',
    },
    link: {
        color: '#fff',
        textDecoration: 'none',
        fontSize: '15px',
    },
    hamburger: {
        display: 'none',
        background: 'none',
        border: 'none',
        color: '#fff',
        fontSize: '24px',
        cursor: 'pointer',
    },
    mobileMenu: {
        position: 'absolute',
        top: '56px',
        left: 0,
        right: 0,
        backgroundColor: '#1a1a1a',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px',
        zIndex: 100,
    },
    mobileLink: {
        color: '#fff',
        textDecoration: 'none',
        padding: '10px 0',
        fontSize: '16px',
    }
    }

    export default Navbar