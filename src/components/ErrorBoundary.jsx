import { Component } from 'react'
import '../styles/ErrorBoundary.css'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      language: 'sv',
    }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('Error boundary caught:', error, info)
  }

  getTranslation(key) {
    const translations = {
      sv: {
        title: 'Något gick fel 😕',
        description: 'Vi stötte på ett problem. Du kan försöka igen nedan.',
        reload: 'Ladda om sidan',
        tryAgain: 'Försök igen',
        offline: 'Du verkar vara offline. Kontrollera din internetanslutning.',
      },
      en: {
        title: 'Something went wrong 😕',
        description: 'We encountered a problem. You can try again below.',
        reload: 'Reload page',
        tryAgain: 'Try again',
        offline: 'You appear to be offline. Please check your internet connection.',
      },
    }
    return translations[this.state.language]?.[key] || translations['en'][key]
  }

  handleReload = () => {
    window.location.reload()
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      const isOffline = !navigator.onLine
      return (
        <div className="error-boundary">
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h1>{this.getTranslation('title')}</h1>
            <p className="error-description">
              {isOffline ? this.getTranslation('offline') : this.getTranslation('description')}
            </p>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="error-details">
                <summary>Error details (dev only)</summary>
                <pre>{this.state.error.toString()}</pre>
              </details>
            )}
            <div className="error-actions">
              <button className="btn-primary" onClick={this.handleRetry}>
                {this.getTranslation('tryAgain')}
              </button>
              <button className="btn-secondary" onClick={this.handleReload}>
                {this.getTranslation('reload')}
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
