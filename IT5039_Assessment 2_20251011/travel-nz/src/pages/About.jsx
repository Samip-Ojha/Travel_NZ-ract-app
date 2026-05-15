    function About() {
    return (
        <div style={styles.page}>

        {/* Hero Banner */}
        <div style={styles.banner}>
            <h1 style={styles.bannerTitle}>About Travel NZ</h1>
        </div>

        {/* Our Story */}
        <div style={styles.section}>
            <h2 style={styles.heading}>Our Story</h2>
            <p style={styles.text}>
            Travel NZ was founded with one simple goal — to share the incredible beauty of
            Aotearoa New Zealand with the world. From the dramatic fjords of Fiordland to the
            volcanic plateaus of the central North Island, we craft tours that go beyond the
            ordinary and create memories that last a lifetime.
            </p>
            <p style={styles.text}>
            Our team of local guides has decades of combined experience and a deep love for
            this land. We believe that travel should be immersive, responsible, and joyful.
            Every tour we offer reflects our commitment to quality, safety, and authentic
            New Zealand experiences.
            </p>
        </div>

        {/* Values */}
        <div style={styles.valuesSection}>
            <h2 style={{ ...styles.heading, textAlign: 'center' }}>What We Stand For</h2>
            <div style={styles.valuesGrid}>
            {values.map((v, i) => (
                <div key={i} style={styles.valueCard}>
                <span style={styles.valueIcon}>{v.icon}</span>
                <h3 style={styles.valueTitle}>{v.title}</h3>
                <p style={styles.valueText}>{v.text}</p>
                </div>
            ))}
            </div>
        </div>

        {/* Contact Info */}
        <div style={styles.section}>
            <h2 style={styles.heading}>Get In Touch</h2>

            <div style={styles.contactRow}>
            <span style={styles.contactIcon}>📞</span>
            <div>
                <p style={styles.contactLabel}>Phone</p>
                <p style={styles.contactValue}>+64 9 123 4567</p>
            </div>
            </div>

            <div style={styles.contactRow}>
            <span style={styles.contactIcon}>✉️</span>
            <div>
                <p style={styles.contactLabel}>Email</p>
                <p style={styles.contactValue}>hello@travelnz.co.nz</p>
            </div>
            </div>

            <div style={styles.contactRow}>
            <span style={styles.contactIcon}>📍</span>
            <div>
                <p style={styles.contactLabel}>Office</p>
                <p style={styles.contactValue}>12 Quay Street, Auckland CBD, New Zealand</p>
            </div>
            </div>

            {/* Embedded Map */}
            <div style={styles.mapWrapper}>
            <iframe
                title="Travel NZ Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.4!2d174.7633!3d-36.8442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDUwJzM5LjEiUyAxNzTCsDQ1JzQ3LjkiRQ!5e0!3m2!1sen!2snz!4v1234567890"
                width="100%"
                height="350"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
            />
            </div>
        </div>
        </div>
    )
    }

    const values = [
    { icon: '🌿', title: 'Sustainable Travel', text: 'We minimise our environmental footprint and support local communities on every tour.' },
    { icon: '🧭', title: 'Expert Guides', text: 'All our guides are certified locals with deep knowledge of New Zealand\'s landscapes and culture.' },
    { icon: '❤️', title: 'Passion for NZ', text: 'We genuinely love this country and that passion shows in every tour we design.' },
    ]

    const styles = {
    page: { },
    banner: {
        backgroundImage: 'url(https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=1400)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bannerTitle: {
        color: '#fff',
        fontSize: '40px',
        textShadow: '0 2px 10px rgba(0,0,0,0.6)',
    },
    section: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '48px 24px',
    },
    heading: {
        fontSize: '26px',
        marginBottom: '20px',
    },
    text: {
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#444',
        marginBottom: '16px',
    },
    valuesSection: {
        backgroundColor: '#f9f9f9',
        padding: '48px 24px',
    },
    valuesGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px',
        maxWidth: '800px',
        margin: '24px auto 0',
    },
    valueCard: {
        backgroundColor: '#fff',
        padding: '24px',
        borderRadius: '12px',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    valueIcon: { fontSize: '32px' },
    valueTitle: { fontSize: '17px', margin: '12px 0 8px' },
    valueText: { fontSize: '14px', color: '#666', lineHeight: '1.6' },
    contactRow: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
        marginBottom: '24px',
    },
    contactIcon: { fontSize: '24px', marginTop: '2px' },
    contactLabel: { fontSize: '13px', color: '#888', marginBottom: '4px' },
    contactValue: { fontSize: '16px', color: '#222' },
    mapWrapper: { marginTop: '32px' },
    }

    export default About