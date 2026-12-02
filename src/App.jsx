import { useState, useEffect, useRef } from 'react'
import { RetellClient } from 'retell-client-js-sdk'
import './App.css'

const publicKey = import.meta.env.VITE_RETELL_PUBLIC_KEY?.trim()
const agentId = import.meta.env.VITE_RETELL_AGENT_ID?.trim()

function App() {
  const [status, setStatus] = useState('ended')
  const [error, setError] = useState(null)
  const callRef = useRef(null)

  useEffect(() => {
    return () => {
      const call = callRef.current
      callRef.current = null
      call?.end().catch(console.error)
    }
  }, [])

  const startConversation = () => {
    if (callRef.current) return

    setError(null)

    if (!publicKey?.startsWith('public_key_') || !agentId) {
      setError('Retell bağlantısı için Public Key ve Voice Agent ID ayarlanmalı.')
      return
    }

    setStatus('connecting')

    try {
      const client = new RetellClient({ key: publicKey })
      const call = client.createWebCall({
        agent_id: agentId,
        hooks: {
          onStatus: (nextStatus) => {
            if (callRef.current === call) setStatus(nextStatus)
          },
          onError: (cause) => {
            if (callRef.current === call) {
              setError(`Retell.ai bağlantı hatası: ${cause.message}`)
            }
          },
          onEnd: () => {
            if (callRef.current === call) {
              callRef.current = null
              setStatus('ended')
            }
          },
        },
      })
      callRef.current = call
    } catch (cause) {
      setError(`Retell.ai bağlantı hatası: ${cause.message}`)
      setStatus('ended')
    }
  }

  const stopConversation = async () => {
    const call = callRef.current
    if (!call) return

    try {
      await call.end()
    } catch (cause) {
      if (callRef.current === call) {
        setError(`Konuşma sonlandırılamadı: ${cause.message}`)
      }
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">call.ai</h1>
        <p className="subtitle">Sesli AI Asistanınız</p>
        
        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {status !== 'live' ? (
          <button 
            className="start-button" 
            onClick={startConversation}
            disabled={status === 'connecting'}
          >
            {status === 'connecting' ? 'Bağlanıyor...' : 'Start'}
          </button>
        ) : (
          <div className="connected-state">
            <div className="status-indicator">
              <span className="status-dot"></span>
              <span>Bağlı - Konuşabilirsiniz</span>
            </div>
            <button 
              className="stop-button" 
              onClick={stopConversation}
            >
              Durdur
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App

