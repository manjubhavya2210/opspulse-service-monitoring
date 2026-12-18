
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const [monitors, setMonitors] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [incidentLoading, setIncidentLoading] = useState(true);
  const [error, setError] = useState('');
  const [incidentError, setIncidentError] = useState('');

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState('GET');
  const [checkInterval, setCheckInterval] = useState('5');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const fetchMonitors = async () => {
    try {
      const response = await api.get('/monitors');
      setMonitors(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load monitors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadDashboardData = async () => {
      const [monitorResult, incidentResult] = await Promise.allSettled([
        api.get('/monitors'),
        api.get('/incidents')
      ]);

      if (!isMounted) return;

      if (monitorResult.status === 'fulfilled') {
        setMonitors(monitorResult.value.data);
        setError('');
      } else {
        setError(
          monitorResult.reason.response?.data?.message ||
          'Unable to load monitors.'
        );
      }

      if (incidentResult.status === 'fulfilled') {
        setIncidents(incidentResult.value.data);
        setIncidentError('');
      } else {
        setIncidentError(
          incidentResult.reason.response?.data?.message ||
          'Unable to load incidents.'
        );
      }

      setLoading(false);
      setIncidentLoading(false);
    };

    loadDashboardData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddMonitor = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');

    const trimmedName = name.trim();
    const trimmedUrl = url.trim();
    const interval = Number(checkInterval);

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setFormError('Monitor name must contain between 2 and 50 characters.');
      return;
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(trimmedUrl);

      if (
        !['http:', 'https:'].includes(parsedUrl.protocol) ||
        !parsedUrl.hostname
      ) {
        throw new Error('Invalid URL');
      }
    } catch {
      setFormError('Please enter a valid HTTP or HTTPS URL.');
      return;
    }

    if (!['GET', 'HEAD'].includes(method)) {
      setFormError('HTTP method must be GET or HEAD.');
      return;
    }

    if (
      !Number.isInteger(interval) ||
      interval < 1 ||
      interval > 60
    ) {
      setFormError('Check interval must be a whole number between 1 and 60.');
      return;
    }

    setCreating(true);

    try {
      await api.post('/monitors', {
        name: trimmedName,
        url: parsedUrl.toString(),
        method,
        checkInterval: interval
      });

      setName('');
      setUrl('');
      setMethod('GET');
      setCheckInterval('5');
      setSuccess('Monitor added successfully.');

      await fetchMonitors();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
        'Unable to add monitor. Please try again.'
      );
    } finally {
      setCreating(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatDuration = (duration) => {
    if (duration == null) return 'Ongoing';

    const totalSeconds = Math.floor(duration / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const upCount = monitors.filter((m) => m.status === 'UP').length;
  const downCount = monitors.filter((m) => m.status === 'DOWN').length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>OpsPulse</h1>
          <p>Service Monitoring Dashboard</p>
        </div>

        <div>
          <span>{user?.name || user?.email}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h2>Overview</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Monitors</h3>
            <p>{monitors.length}</p>
          </div>

          <div className="stat-card">
            <h3>Operational</h3>
            <p>{upCount}</p>
          </div>

          <div className="stat-card">
            <h3>Down</h3>
            <p>{downCount}</p>
          </div>
        </div>

        <section className="monitor-section">
          <h2>Add New Monitor</h2>

          <form onSubmit={handleAddMonitor} className="monitor-form">
            <label>Monitor Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Example: My Website"
              minLength={2}
              maxLength={50}
              required
            />

            <label>Website / API URL</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              required
            />

            <label>HTTP Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option value="GET">GET</option>
              <option value="HEAD">HEAD</option>
            </select>

            <label>Check Interval (minutes)</label>
            <input
              type="number"
              min="1"
              max="60"
              step="1"
              value={checkInterval}
              onChange={(e) => setCheckInterval(e.target.value)}
              required
            />

            {formError && (
              <p className="error-message">{formError}</p>
            )}

            {success && (
              <p className="success-message">{success}</p>
            )}

            <button type="submit" disabled={creating}>
              {creating ? 'Adding Monitor...' : 'Add Monitor'}
            </button>
          </form>
        </section>

        <section className="monitor-section">
          <h2>Your Monitors</h2>

          {loading && <p>Loading monitors...</p>}
          {error && <p className="error-message">{error}</p>}

          {!loading && !error && monitors.length === 0 && (
            <p>No monitors added yet.</p>
          )}

          {!loading && !error && monitors.length > 0 && (
            <div className="monitor-list">
              {monitors.map((monitor) => (
                <div className="monitor-card" key={monitor._id}>
                  <div>
                    <h3>{monitor.name}</h3>
                    <p>{monitor.url}</p>
                    <p>
                      {monitor.method} · Every {monitor.checkInterval} minutes
                    </p>
                  </div>

                  <span className={`status ${monitor.status.toLowerCase()}`}>
                    {monitor.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="monitor-section">
          <h2>Incident History</h2>

          {incidentLoading && <p>Loading incidents...</p>}

          {incidentError && (
            <p className="error-message">{incidentError}</p>
          )}

          {!incidentLoading && !incidentError && incidents.length === 0 && (
            <p>No incidents recorded yet.</p>
          )}

          {!incidentLoading && !incidentError && incidents.length > 0 && (
            <div className="monitor-list">
              {incidents.map((incident) => (
                <div className="monitor-card" key={incident._id}>
                  <div>
                    <h3>
                      {incident.monitorName ||
                        incident.monitor?.name ||
                        'Deleted monitor'}
                    </h3>

                    <p>
                      {incident.monitorUrl ||
                        incident.monitor?.url ||
                        'URL unavailable'}
                    </p>

                    <p>
                      Started: {new Date(incident.startedAt).toLocaleString()}
                    </p>

                    <p>
                      {incident.resolvedAt
                        ? `Resolved: ${new Date(incident.resolvedAt).toLocaleString()}`
                        : 'Not yet resolved'}
                    </p>

                    <p>
                      Duration: {formatDuration(incident.duration)}
                    </p>
                  </div>

                  <span
                    className={`status ${
                      incident.status === 'OPEN' ? 'down' : 'up'
                    }`}
                  >
                    {incident.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
