import type { ImageKey } from './images';

export const day: [time: string, title: string, text: string, image: ImageKey][] = [
  ['07:30', 'Venue opened and checked', 'The hall is inspected, desks numbered at regulation spacing and rules posted at the entrance.', 's_hall19'],
  ['08:15', 'Candidates arrive', 'Walk-through screening, photo ID and QR verification for every candidate before entry.', 'qr_scan'],
  ['08:45', 'Briefing and seating', 'Candidates are briefed on the rules and seated to the plan. Personal items are stored away.', 's_teacher11'],
  ['09:00', 'Papers opened', 'Sealed papers are opened in front of candidates. Start and end times are posted on the board.', 's_answer13'],
  ['09:05', 'Live invigilation', 'Invigilators patrol the room, log anything unusual and escalate incidents immediately.', 's_student15'],
  ['12:10', 'Papers sealed', 'Scripts are counted, sealed and logged against the attendance register.', 's_sheet14'],
  ['Same day', 'Report sent', 'Attendance, incident logs and evidence go to the awarding body in one record.', 's_meet4'],
];

// home "Our Candidate Journey": the client's ten steps, numbered rather than timed
export const journey: [step: string, title: string, text: string, image: ImageKey][] = [
  ['01', 'Venue Readiness Check', 'Ensuring the examination venue, facilities, equipment and seating arrangements are fully prepared before the examination begins.', 'hall'],
  ['02', 'Test Day Staff & Supervisor Arrival', 'Ensuring all test-day staff and supervisors arrive on time, complete their assigned responsibilities and are briefed on examination procedures.', 'svc_inv'],
  ['03', 'Candidate Arrival & Registration', 'Welcoming candidates, confirming their attendance and guiding them through the registration process.', 'entrance'],
  ['04', 'Three-Way Candidate Verification', 'Verifying candidate identities through a three-way checking process to ensure accuracy, authenticity and examination security.', 'verify'],
  ['05', 'Candidate ID Scanning & QR Code Verification', 'Scanning candidate identification and QR codes to validate registration details and confirm examination eligibility.', 'qr_scan'],
  ['06', 'Candidate Allocation & Seating According to Candidate/Centre Numbers', 'Directing candidates to their designated seats based on their assigned candidate and centre numbers to ensure an organised examination environment.', 'hall_rows'],
  ['07', 'Examination Commencement, Monitoring & Supervision', 'Ensuring the examination starts as scheduled while supervisors monitor candidates, maintain examination integrity and oversee compliance with examination regulations.', 'inv_walk'],
  ['08', 'Examination Completion & Submission', 'Managing the examination closing process, ensuring candidates complete their assessments and successfully submit their responses.', 'exam_sitting'],
  ['09', 'Candidate Exit & Venue Clearance', 'Supervising the orderly departure of candidates and ensuring the examination venue is properly cleared after the session.', 'corridor'],
  ['10', 'Post-Examination Reporting & Reconciliation', 'Reviewing attendance, examination records and incident reports while completing the necessary post-examination documentation and reconciliation.', 'board'],
];

// film chapters: start second, title, caption (TODO: real film)
export const filmChapters: [number, string, string][] = [
  [0, 'Doors and screening', 'Walk-through screening at the entrance'],
  [3.4, 'Identity and QR check', 'Photo ID and QR verified at registration'],
  [6.8, 'Candidate briefing', 'Rules explained before the session'],
  [10.2, 'Session board posted', 'Exam, start and end times on the board'],
  [13.6, 'Supervised sitting', 'Invigilators on the floor'],
  [17.0, 'Hall reset', 'Ready for the next sitting'],
];
export const filmSeconds = 21;

// hall replay log: progress point, clock, text (illustrative)
export const hallLog: [number, string, string][] = [
  [0, '08:15', 'Doors opened. Candidate screening and ID verification began.'],
  [7, '08:19', 'First candidate verified using photo ID and QR code.'],
  [30, '08:38', '24 of 48 candidates checked in.'],
  [58, '08:57', 'All 48 candidates checked in. Doors closed.'],
  [62, '09:00', 'Examination papers unsealed in the presence of candidates.'],
  [81, '10:42', 'Incident at Desk C4: Candidate became unwell and was escorted. Incident time recorded.'],
  [95, '12:00', 'Examination concluded. Answer scripts collected.'],
  [99, '12:10', 'Answer scripts sealed. Examination report submitted to the awarding body.'],
];
