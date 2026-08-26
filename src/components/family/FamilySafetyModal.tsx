import React, { useState } from 'react';
import { Users, ShieldCheck, AlertCircle, BatteryCharging, MapPin, Plus, Lock, X, Check, Share2 } from 'lucide-react';
import { FamilyMemberStatus } from '../../types';

interface FamilySafetyModalProps {
  onClose: () => void;
}

export const FamilySafetyModal: React.FC<FamilySafetyModalProps> = ({ onClose }) => {
  const [circlePin, setCirclePin] = useState('8492');
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [members, setMembers] = useState<FamilyMemberStatus[]>([
    {
      id: 'fam-01',
      name: 'Mohith S (You)',
      relation: 'Self',
      phone: '+91 98400 12345',
      status: 'SAFE',
      lastCheckIn: 'Just now',
      batteryLevel: 88,
      locationShared: true,
      message: 'At home base in Coimbatore North. All clear.'
    },
    {
      id: 'fam-02',
      name: 'Ananya S',
      relation: 'Sister',
      phone: '+91 98400 67890',
      status: 'SAFE',
      lastCheckIn: '12 mins ago',
      batteryLevel: 64,
      locationShared: true,
      message: 'Reached university campus safely.'
    },
    {
      id: 'fam-03',
      name: 'Ravi S',
      relation: 'Father',
      phone: '+91 94430 54321',
      status: 'NEED_ASSISTANCE',
      lastCheckIn: '35 mins ago',
      batteryLevel: 22,
      locationShared: false,
      message: 'Power outage in sector 4. Heavy rain starting.'
    }
  ]);

  const [myNewStatus, setMyNewStatus] = useState<'SAFE' | 'NEED_ASSISTANCE' | 'EMERGENCY'>('SAFE');
  const [myMessage, setMyMessage] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRelation, setNewMemberRelation] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleUpdateMyStatus = () => {
    setMembers(prev => prev.map(m => {
      if (m.relation === 'Self') {
        return {
          ...m,
          status: myNewStatus,
          message: myMessage || m.message,
          lastCheckIn: 'Just now'
        };
      }
      return m;
    }));
    setMyMessage('');
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName) return;

    const newM: FamilyMemberStatus = {
      id: `fam-${Date.now()}`,
      name: newMemberName,
      relation: newMemberRelation || 'Family',
      phone: newMemberPhone,
      status: 'SAFE',
      lastCheckIn: 'Just added',
      batteryLevel: 100,
      locationShared: false
    };

    setMembers(prev => [...prev, newM]);
    setNewMemberName('');
    setNewMemberRelation('');
    setNewMemberPhone('');
    setShowAddForm(false);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 680 }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(9, 14, 23, 0.95)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 'var(--radius-md)',
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid var(--accent-indigo)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Users size={18} color="var(--accent-indigo)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', color: '#FFFFFF', margin: 0 }}>
                Private Family Safety Circle
              </h3>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                ENCRYPTED PIN-PROTECTED GROUP • OPT-IN PRIVACY ONLY
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Quick Check-in Broadcast Card */}
          <div style={{
            background: 'rgba(15, 23, 38, 0.85)',
            border: '1px solid var(--border-cyan)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 18px'
          }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)', fontWeight: 700, display: 'block', marginBottom: 8 }}>
              POST YOUR STATUS CHECK-IN:
            </span>

            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <button
                onClick={() => setMyNewStatus('SAFE')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 'var(--radius-md)',
                  background: myNewStatus === 'SAFE' ? 'rgba(52, 199, 89, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${myNewStatus === 'SAFE' ? 'var(--accent-green)' : 'var(--border-subtle)'}`,
                  color: myNewStatus === 'SAFE' ? 'var(--accent-green)' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ✓ I AM SAFE
              </button>
              <button
                onClick={() => setMyNewStatus('NEED_ASSISTANCE')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 'var(--radius-md)',
                  background: myNewStatus === 'NEED_ASSISTANCE' ? 'rgba(255, 149, 0, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${myNewStatus === 'NEED_ASSISTANCE' ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                  color: myNewStatus === 'NEED_ASSISTANCE' ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ⚠️ NEED ASSISTANCE
              </button>
              <button
                onClick={() => setMyNewStatus('EMERGENCY')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 'var(--radius-md)',
                  background: myNewStatus === 'EMERGENCY' ? 'rgba(255, 59, 48, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${myNewStatus === 'EMERGENCY' ? 'var(--accent-red)' : 'var(--border-subtle)'}`,
                  color: myNewStatus === 'EMERGENCY' ? 'var(--accent-red)' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                🚨 SOS EMERGENCY
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={myMessage}
                onChange={e => setMyMessage(e.target.value)}
                placeholder="Optional check-in note (e.g. at shelter, battery low)..."
                className="input-control"
                style={{ fontSize: '0.82rem', padding: '6px 10px' }}
              />
              <button onClick={handleUpdateMyStatus} className="btn-primary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                Post Status
              </button>
            </div>
          </div>

          {/* Member List */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                CIRCLE MEMBERS ({members.length})
              </span>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="btn-ghost"
                style={{ padding: '4px 8px', fontSize: '0.74rem', color: 'var(--accent-cyan)' }}
              >
                <Plus size={12} /> Add Member
              </button>
            </div>

            {/* Add Member Form */}
            {showAddForm && (
              <form onSubmit={handleAddMember} style={{ background: 'rgba(15, 23, 38, 0.9)', padding: '12px', borderRadius: 'var(--radius-md)', marginBottom: 12, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 8, alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newMemberName}
                  onChange={e => setNewMemberName(e.target.value)}
                  className="input-control"
                  style={{ fontSize: '0.78rem', padding: '6px' }}
                  required
                />
                <input
                  type="text"
                  placeholder="Relation (e.g. Mother)"
                  value={newMemberRelation}
                  onChange={e => setNewMemberRelation(e.target.value)}
                  className="input-control"
                  style={{ fontSize: '0.78rem', padding: '6px' }}
                />
                <input
                  type="text"
                  placeholder="Mobile Number"
                  value={newMemberPhone}
                  onChange={e => setNewMemberPhone(e.target.value)}
                  className="input-control"
                  style={{ fontSize: '0.78rem', padding: '6px' }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                  Save
                </button>
              </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {members.map(member => {
                let statusColor = 'var(--accent-green)';
                let statusLabel = 'SAFE';
                if (member.status === 'NEED_ASSISTANCE') {
                  statusColor = 'var(--accent-amber)';
                  statusLabel = 'NEEDS HELP';
                } else if (member.status === 'EMERGENCY') {
                  statusColor = 'var(--accent-red)';
                  statusLabel = 'EMERGENCY';
                }

                return (
                  <div
                    key={member.id}
                    style={{
                      background: 'rgba(10, 16, 28, 0.7)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FFFFFF' }}>{member.name}</span>
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>({member.relation})</span>
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          background: `${statusColor}20`,
                          color: statusColor,
                          border: `1px solid ${statusColor}50`
                        }}>
                          {statusLabel}
                        </span>
                      </div>

                      {member.message && (
                        <p style={{ fontSize: '0.76rem', color: '#CBD5E1', margin: '4px 0 0 0' }}>
                          "{member.message}"
                        </p>
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <span>Updated: {member.lastCheckIn}</span>
                        <span>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <BatteryCharging size={12} color="var(--accent-cyan)" />
                          {member.batteryLevel}% Battery
                        </span>
                        <span>•</span>
                        <span>{member.phone}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 6 }}>
                      {member.phone && (
                        <a href={`tel:${member.phone}`} className="btn-secondary" style={{ padding: '6px 10px', fontSize: '0.74rem' }}>
                          Call
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Lock size={12} color="var(--accent-cyan)" />
            Family Circle PIN: <strong>{circlePin}</strong> • All coordinates & messages are end-to-end encrypted within this group.
          </div>
        </div>
      </div>
    </div>
  );
};
