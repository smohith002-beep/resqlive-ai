import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Shield, AlertCircle, RefreshCw, X, Radio } from 'lucide-react';
import { LiveDisasterEvent, EmergencyResource } from '../../types';
import { AICopilotService, CopilotMessage } from '../../services/ai/copilotService';

interface ResQLiveCopilotProps {
  liveEvents: LiveDisasterEvent[];
  resources: EmergencyResource[];
  userLocationName: string;
  userCoords?: { lat: number; lng: number };
  onClose?: () => void;
}

export const ResQLiveCopilot: React.FC<ResQLiveCopilotProps> = ({
  liveEvents,
  resources,
  userLocationName,
  userCoords,
  onClose
}) => {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'welcome-01',
      sender: 'AI',
      text: `Hello! I am **ResQLive AI Copilot**, your real-time disaster intelligence assistant.\n\nI am synchronized with **${liveEvents.length} live disaster alerts**, official USGS seismology networks, and local emergency facility registries. How can I assist your safety today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      verificationTag: 'AI_ASSISTED',
      safetyDisclaimer: 'Information is derived strictly from active open telemetry and verified authorities. Always heed official sirens and emergency responder directives.'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    const userMsg: CopilotMessage = {
      id: `user-${Date.now()}`,
      sender: 'USER',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsProcessing(true);

    setTimeout(() => {
      const aiResponse = AICopilotService.generateResponse(
        query,
        liveEvents,
        resources,
        userCoords ? { lat: userCoords.lat, lng: userCoords.lng, name: userLocationName } : { lat: 11.0168, lng: 76.9558, name: userLocationName }
      );
      setMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 450);
  };

  const samplePrompts = [
    'What is happening near me?',
    'Find verified emergency resources',
    'Are there any active cyclone alerts?',
    'Explain the earthquake safety protocol',
    'Am I safe in my current area?'
  ];

  return (
    <div className="glass-panel" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      minHeight: 450,
      border: '1px solid var(--border-cyan)',
      overflow: 'hidden'
    }}>
      {/* Copilot Header */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(9, 14, 23, 0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(99, 102, 241, 0.3))',
            border: '1px solid var(--accent-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot size={18} color="var(--accent-cyan)" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FFFFFF' }}>
                ResQLive AI Copilot
              </span>
              <span className="hud-badge badge-ai" style={{ fontSize: '0.62rem' }}>
                GROUNDED AI
              </span>
            </div>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              SYNCHRONIZED WITH {userLocationName}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="live-beacon" />
          {onClose && (
            <button onClick={onClose} className="btn-ghost" style={{ padding: '4px' }}>
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div style={{
        flex: 1,
        padding: '14px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
        {messages.map(msg => {
          const isAi = msg.sender === 'AI';
          return (
            <div
              key={msg.id}
              style={{
                alignSelf: isAi ? 'flex-start' : 'flex-end',
                maxWidth: '92%',
                display: 'flex',
                flexDirection: 'column',
                gap: 4
              }}
            >
              <div style={{
                background: isAi ? 'rgba(15, 23, 38, 0.95)' : 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
                border: isAi ? '1px solid var(--border-medium)' : 'none',
                borderRadius: isAi ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
                padding: '12px 14px',
                color: '#FFFFFF',
                fontSize: '0.85rem',
                lineHeight: 1.5,
                boxShadow: isAi ? '0 4px 15px rgba(0,0,0,0.4)' : '0 4px 12px rgba(2, 132, 199, 0.35)',
                whiteSpace: 'pre-line'
              }}>
                {msg.text}

                {/* Referenced Live Events Chip List */}
                {msg.referencedEvents && msg.referencedEvents.length > 0 && (
                  <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent-cyan)' }}>
                      VERIFIED TELEMETRY SOURCES:
                    </span>
                    {msg.referencedEvents.map(ev => (
                      <div key={ev.id} style={{ fontSize: '0.72rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ color: ev.severity === 'CRITICAL' ? '#FF3B30' : '#00E5FF' }}>●</span>
                        <span>{ev.title} ({ev.source})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Timestamp & Verification Tag */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                alignSelf: isAi ? 'flex-start' : 'flex-end',
                paddingLeft: isAi ? 4 : 0
              }}>
                <span className="mono">{msg.timestamp}</span>
                {msg.verificationTag && (
                  <span className={`hud-badge ${msg.verificationTag === 'OFFICIAL' ? 'badge-official' : msg.verificationTag === 'VERIFIED ORGANIZATION' ? 'badge-verified' : 'badge-ai'}`} style={{ fontSize: '0.6rem', padding: '1px 6px' }}>
                    {msg.verificationTag}
                  </span>
                )}
              </div>

              {/* Safety Disclaimer */}
              {msg.safetyDisclaimer && (
                <div style={{
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                  fontStyle: 'italic',
                  paddingLeft: 4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <AlertCircle size={10} color="var(--accent-amber)" />
                  {msg.safetyDisclaimer}
                </div>
              )}
            </div>
          );
        })}

        {isProcessing && (
          <div style={{
            alignSelf: 'flex-start',
            background: 'rgba(15, 23, 38, 0.8)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '4px 14px 14px 14px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <RefreshCw size={14} className="animate-spin" color="var(--accent-cyan)" />
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
              Querying live crisis telemetry...
            </span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div style={{
        padding: '6px 12px',
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(8, 12, 20, 0.8)',
        display: 'flex',
        gap: 6,
        overflowX: 'auto',
        whiteSpace: 'nowrap'
      }}>
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="btn-ghost"
            style={{
              fontSize: '0.72rem',
              padding: '4px 8px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)'
            }}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message Input Box */}
      <div style={{
        padding: '10px 14px',
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(9, 14, 23, 0.95)',
        display: 'flex',
        gap: 8
      }}>
        <input
          type="text"
          value={inputQuery}
          onChange={e => setInputQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask ResQLive Copilot about alerts, resources, or safety..."
          className="input-control"
          style={{ fontSize: '0.84rem', padding: '8px 12px' }}
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputQuery.trim() || isProcessing}
          className="btn-primary"
          style={{ padding: '8px 14px' }}
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
};
