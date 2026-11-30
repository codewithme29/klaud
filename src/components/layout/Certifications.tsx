
import { CheckCircle } from 'lucide-react';
import isoImage from '@/assets/images/iso.png';
import dpiitImage from '@/assets/images/dpiit.png';
import isoCertificate from '../../assets/certificates/isocert.pdf';
import dpiitCertificate from '../../assets/certificates/dpiiit.pdf';

export function Certifications() {

  return (
    <section className="relative overflow-hidden border-y border-primary/20 bg-[var(--bg-secondary)] py-16 sm:py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
            Trust & Recognition
          </span>

          <h2 className="mt-3 font-heading text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Recognised Standards.
            <span className="block text-[var(--text-primary)]">
              Trusted Practices.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Our commitment to quality, integrity and professional standards
            is reflected in our certifications and recognition.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">

          {/* ISO Certification */}
          <div className="group flex flex-col items-center rounded-2xl border border-primary/20 bg-[var(--bg-primary)] p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">

            <a
              href={isoCertificate}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View ISO 9001:2015 certificate in a new tab"
              className="flex h-48 w-full cursor-pointer items-center justify-center overflow-hidden"
            >
              <img
                src={isoImage}
                alt="ISO 9001:2015 Certification - KAPI KAVACH"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </a>

            <span className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Quality Certification
            </span>

            <h3 className="mt-2 font-heading text-xl font-bold text-[var(--text-primary)]">
              ISO 9001:2015
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Certified Quality Management System, reflecting our commitment
              to consistent processes and quality standards.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-xs font-medium text-secondary">
              <CheckCircle className="h-4 w-4" />
              Certified
            </div>

            <a
              href={isoCertificate}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline"
            >
              View Certificate
            </a>
          </div>

          {/* DPIIT Recognition */}
          <div className="group flex flex-col items-center rounded-2xl border border-primary/20 bg-[var(--bg-primary)] p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">

            <a
              href={dpiitCertificate}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View DPIIT Startup India recognition certificate in a new tab"
              className="flex h-48 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-white"
            >
              <img
                src={dpiitImage}
                alt="DPIIT Startup India Recognition - KAPI KAVACH"
                className="h-full w-full bg-white object-contain transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </a>

            <span className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Government Recognition
            </span>

            <h3 className="mt-2 font-heading text-xl font-bold text-[var(--text-primary)]">
              DPIIT Recognised
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Recognised by the Department for Promotion of Industry and
              Internal Trade under the Startup India initiative.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-xs font-medium text-secondary">
              <CheckCircle className="h-4 w-4" />
              Startup India
            </div>

            <a
              href={dpiitCertificate}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:underline"
            >
              View Certificate
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Certifications;
