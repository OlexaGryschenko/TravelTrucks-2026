// # Сторінка 404
import Button from '@/components/common/Button/Button';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: 'calc(100vh - 72px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <h1 style={{ margin: 0, fontSize: '48px', fontWeight: 600, color: '#101828' }}>
        404
      </h1>
      <p style={{ margin: 0, fontSize: '18px', color: '#475467' }}>
        Sorry, the page you are looking for does not exist.
      </p>
      <Button href="/" style={{ marginTop: '8px' }}>
        Back to Home
      </Button>
    </section>
  );
}