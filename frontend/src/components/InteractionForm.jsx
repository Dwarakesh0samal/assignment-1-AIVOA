import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateFormField, resetForm } from '../store/interactionSlice';
import { 
  Save, RefreshCw, User, Calendar, MessageSquare, 
  ClipboardList, Package, ThumbsUp, Layers, 
  MapPin, Clock, FileText, Send, CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const InteractionForm = () => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.interaction.formData);
  const [loading, setLoading] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateFormField({ field: name, value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/log-interaction', formData);
      toast.success('Interaction indexed successfully!', {
        icon: '🚀',
        style: { background: '#0f172a', color: '#fff', border: '1px solid #6366f1' }
      });
    } catch (error) {
      toast.error('Sync failed. Terminal offline.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Group 1: Core Logistics */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '4px 12px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#6366f1' }}>STEP 01</div>
          <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.05)' }} />
        </div>
        
        <div className="input-grid">
          <div className="field-group">
            <label className="field-label"><User /> HCP Identity</label>
            <input
              type="text"
              name="hcpName"
              value={formData.hcpName}
              onChange={handleChange}
              placeholder="Dr. Alexander Smith"
              className="field-input"
              required
            />
          </div>
          <div className="field-group">
            <label className="field-label"><Clock /> Date & Time</label>
            <input
              type="datetime-local"
              name="dateTime"
              value={formData.dateTime}
              onChange={handleChange}
              className="field-input"
              required
            />
          </div>
        </div>

        <div className="input-grid">
          <div className="field-group">
            <label className="field-label"><Layers /> Interaction Protocol</label>
            <select
              name="interactionType"
              value={formData.interactionType}
              onChange={handleChange}
              className="field-select"
            >
              <option value="meeting">Physical Meeting</option>
              <option value="call">Tele-Call</option>
              <option value="email">Digital Outreach</option>
              <option value="virtual">Virtual Sync</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label"><MapPin /> Attendees</label>
            <input
              type="text"
              name="attendees"
              value={formData.attendees}
              onChange={handleChange}
              placeholder="List all stakeholders..."
              className="field-input"
            />
          </div>
        </div>
      </div>

      {/* Group 2: Intelligence */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '4px 12px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#6366f1' }}>STEP 02</div>
          <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.05)' }} />
        </div>

        <div className="field-group" style={{ marginBottom: '24px' }}>
          <label className="field-label"><ClipboardList /> Topics Discussed</label>
          <textarea
            name="topicsDiscussed"
            value={formData.topicsDiscussed}
            onChange={handleChange}
            placeholder="Outline therapeutic vectors, clinical trials, or product efficacy discussions..."
            className="field-textarea"
            required
          />
        </div>

        <div className="input-grid">
          <div className="field-group">
            <label className="field-label"><FileText /> Assets Shared</label>
            <input
              type="text"
              name="materialsShared"
              value={formData.materialsShared}
              onChange={handleChange}
              placeholder="e.g. Phase III clinical data"
              className="field-input"
            />
          </div>
          <div className="field-group">
            <label className="field-label"><Package /> Sample Logistics</label>
            <input
              type="text"
              name="samplesDistributed"
              value={formData.samplesDistributed}
              onChange={handleChange}
              placeholder="e.g. 5x Test Kits"
              className="field-input"
            />
          </div>
        </div>
      </div>

      {/* Group 3: Outcomes */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '4px 12px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#6366f1' }}>STEP 03</div>
          <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.05)' }} />
        </div>

        <div className="field-group" style={{ marginBottom: '24px' }}>
          <label className="field-label"><ThumbsUp /> Sentiment Analysis</label>
          <div className="sentiment-row">
            {['positive', 'neutral', 'negative'].map((s) => (
              <div
                key={s}
                onClick={() => dispatch(updateFormField({ field: 'sentiment', value: s }))}
                className={`sentiment-option ${formData.sentiment === s ? 'active ' + s : ''}`}
              >
                {formData.sentiment === s && <CheckCircle size={14} />}
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="input-grid">
          <div className="field-group">
            <label className="field-label">Strategic Outcomes</label>
            <textarea
              name="outcomes"
              value={formData.outcomes}
              onChange={handleChange}
              className="field-textarea"
              style={{ minHeight: '80px' }}
            />
          </div>
          <div className="field-group">
            <label className="field-label">Follow-up Vector</label>
            <textarea
              name="followUpActions"
              value={formData.followUpActions}
              onChange={handleChange}
              className="field-textarea"
              style={{ minHeight: '80px' }}
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
        <button
          type="submit"
          disabled={loading}
          className="primary-button"
        >
          {loading ? <RefreshCw className="animate-spin" /> : <Save />}
          {loading ? 'Processing...' : 'Index Interaction Data'}
        </button>
        <button
          type="button"
          onClick={() => dispatch(resetForm())}
          className="secondary-button"
        >
          Reset Buffer
        </button>
      </div>
    </form>
  );
};

export default InteractionForm;
