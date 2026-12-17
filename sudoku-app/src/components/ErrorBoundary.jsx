import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary]', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100svh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            backgroundColor: '#fdfcf7',
            color: '#1f1e1c',
            fontFamily: "'Patrick Hand', 'Inter', system-ui, sans-serif",
            gap: '1rem',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Algo salió mal</h1>
          <p style={{ margin: 0, maxWidth: '380px', color: '#4e4b45', fontSize: '1rem' }}>
            Ocurrió un error inesperado en la aplicación. Puedes recargar la página para continuar.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              marginTop: '0.5rem',
              padding: '0.65rem 1.75rem',
              backgroundColor: '#2b4c7e',
              color: '#ffffff',
              border: '2px solid #1f1e1c',
              borderRadius: '16px 6px 14px 5px / 5px 14px 6px 16px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Recargar página
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
