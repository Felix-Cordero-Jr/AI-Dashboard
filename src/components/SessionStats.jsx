// src/components/SessionStats.jsx
import { formatDuration } from '@/lib/time';

export default function SessionStats({ sessionsToday, topics = [], avgResponseTimeMs }) {
  return (
    <div className="card">
      <div className="card-header fw-semibold">Session Statistics</div>
      <div className="card-body">
        <div className="row g-3">
          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                  <div className="fw-semibold">Sessions Today</div>
                </div>
                <div className="display-6 mb-0">{sessionsToday ?? 0}</div>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="fw-semibold mb-2">Most Common Topics</div>
                <div className="d-flex flex-wrap gap-2">
                  {(topics.length ? topics : ['—']).map((t, i) => (
                    <span key={i} className="badge text-bg-light border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div className="fw-semibold">Avg. Response Time</div>
                <div className="h5 mb-0">{formatDuration(avgResponseTimeMs)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
