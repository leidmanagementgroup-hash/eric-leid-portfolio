/**
 * Certifications Eric has actually earned. The list is empty on purpose: add an
 * entry only with a real certificate (and, when it exists, its verification link).
 * Entries appear in the CV page and in the timeline as "Certificazione".
 *
 * Example:
 * { id: 'google-ai-essentials', issuer: 'Google', title: 'AI Essentials',
 *   date: '2027-02', period: 'Febbraio 2027', credentialUrl: 'https://…', skills: ['Prompting'] }
 */
export type CertificationIssuer = 'IBM' | 'Google' | 'Cisco' | 'HubSpot' | 'Salesforce' | 'Microsoft' | 'Meta' | 'Altro';

export interface Certification {
  id: string;
  issuer: CertificationIssuer;
  /** Name of the issuer when `issuer` is 'Altro'. */
  issuerName?: string;
  title: string;
  /** ISO date (YYYY-MM) of issue. */
  date: string;
  /** Human-readable date, e.g. "Febbraio 2027". */
  period: string;
  /** Public verification page, when the issuer provides one. */
  credentialUrl?: string;
  skills: string[];
}

export const certifications: Certification[] = [];

export const issuerName = (cert: Certification) => (cert.issuer === 'Altro' ? cert.issuerName ?? 'Altro ente' : cert.issuer);
