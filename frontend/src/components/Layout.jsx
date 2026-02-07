import Sidebar from './Sidebar';

export default function Layout({ children }) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{
                flex: 1,
                marginLeft: '280px',
                minHeight: '100vh',
                background: 'var(--bg)',
                transition: 'margin-left 0.3s ease'
            }}>
                {children}
            </main>
        </div>
    );
}
