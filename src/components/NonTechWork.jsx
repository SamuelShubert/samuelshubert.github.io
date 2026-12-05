import jobs from '../data/nonTechWork.json';
import Collapsible from './Collapsible.jsx';

// Jobs outside tech, folded away by default.
export default function NonTechWork() {
  return (
    <Collapsible id="non-tech-work" title="Non-Tech Work Experience">
      <ul className="card-grid">
        {jobs.map((job) => (
          <li key={job.id} className="job card glass">
            <p className="meta">
              <span>{job.period}</span>
              {job.place && <span>{job.place}</span>}
            </p>
            <h3 className="job-title">{job.title}</h3>
            <p className="job-company">{job.company}</p>
            {job.points.length > 0 && (
              <ul className="job-points dash-list">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Collapsible>
  );
}
