/**
 * Case Studies Data
 *
 * Barrel re-exports and helpers for case study data.
 */

// Peer-Tutor Connect (revamped page with PeerTutorCaseStudyData type)
export { peerTutorData, getPeerTutorData } from './peer-tutor-connect';

/** Get all available case study slugs (for static params) */
export function getAllCaseStudySlugs(): string[] {
  return ['peer-tutor-connect'];
}
