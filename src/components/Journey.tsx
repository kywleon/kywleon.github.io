import { JOBS } from '../content/jobs';
import { T } from '../i18n';
import Reveal from './Reveal';

export default function Journey() {
  return (
    <Reveal as="section" from="up" id="journey" className="panel sky">
      <div className="wrap">
        <h2><T en="How I got here" zh="我是怎么走到这里的" /></h2>
        <ol className="road">
          {JOBS.map((job, i) => (
            <li key={job.company}>
              <Reveal from={i % 2 ? 'right' : 'left'} className="card">
                <p className="when"><T {...job.when} /></p>
                <h3>{job.company}</h3>
                <p className="role"><T {...job.role} /></p>
                <p><T {...job.about} /></p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
