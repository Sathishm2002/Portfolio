export default function Footer() {
  return (
    <footer style={{
      padding: '32px 24px',
      borderTop: '1px solid rgba(232,160,160,0.15)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: '10px', textAlign: 'center',
    }}>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-soft)', flex: '1 1 auto' }}>
        © {new Date().getFullYear()} Sathish — Made with care
      </p>
      <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '14px', color: 'var(--rose)', fontWeight: 300, flex: '1 1 auto' }}>
        Designed & built by Sathish M
      </p>
    </footer>
  );
}
