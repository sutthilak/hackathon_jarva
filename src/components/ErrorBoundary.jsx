import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h1>Något gick fel</h1>
          <p>Prova att ladda om sidan.</p>
          <button onClick={() => window.location.reload()}>Ladda om</button>
        </div>
      )
    }
    return this.props.children
  }
}
