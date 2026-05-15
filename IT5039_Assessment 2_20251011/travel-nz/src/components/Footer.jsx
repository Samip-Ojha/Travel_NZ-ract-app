    function Footer() {
    return (
        <footer style={styles.footer}>
        <p style={styles.text}>© Travel NZ 2025</p>
        </footer>
    )
    }

    const styles = {
    footer: {
        backgroundColor: '#1a1a1a',
        padding: '24px',
        textAlign: 'center',
        marginTop: 'auto',
    },
    text: {
        color: '#aaa',
        fontSize: '14px',
    }
    }

    export default Footer