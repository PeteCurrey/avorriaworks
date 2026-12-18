/**
 * The Stack Map. Every break below is derived from the visitor's own answers
 * by a fixed rule. Nothing is scored, estimated or invented.
 */

export type JobSystem = 'none' | 'spreadsheets' | 'joblogic' | 'simpro' | 'bigchange' | 'commusoft' | 'other';
export type WebBuilt = 'agency' | 'inhouse' | 'vendor' | 'none';
export type YesNo = 'yes' | 'no';
export type FieldApp = 'yes' | 'no' | 'paper';
export type TeamSize = '1-5' | '6-20' | '21-100' | '100+';

export interface StackAnswers {
  jobSystem: JobSystem;
  webBuilt: WebBuilt;
  clientLogin: YesNo;
  fieldApp: FieldApp;
  teamSize: TeamSize;
}

export const JOB_SYSTEMS: { value: JobSystem; label: string }[] = [
  { value: 'none', label: 'Nothing formal' },
  { value: 'spreadsheets', label: 'Spreadsheets and paper' },
  { value: 'joblogic', label: 'Joblogic' },
  { value: 'simpro', label: 'Simpro' },
  { value: 'bigchange', label: 'BigChange' },
  { value: 'commusoft', label: 'Commusoft' },
  { value: 'other', label: 'Something else' },
];

export const WEB_BUILT: { value: WebBuilt; label: string }[] = [
  { value: 'agency', label: 'An agency' },
  { value: 'inhouse', label: 'Someone in house' },
  { value: 'vendor', label: 'Our job system vendor' },
  { value: 'none', label: 'We do not have one' },
];

export const TEAM_SIZES: { value: TeamSize; label: string }[] = [
  { value: '1-5', label: '1 to 5' },
  { value: '6-20', label: '6 to 20' },
  { value: '21-100', label: '21 to 100' },
  { value: '100+', label: 'More than 100' },
];

export interface Node {
  id: string;
  label: string;
  /** Position in the "as it is" scatter, as a percentage of the viewBox. */
  x: number;
  y: number;
}

export interface Break {
  from: string;
  to: string;
  note: string;
}

export interface StackResult {
  nodes: Node[];
  breaks: Break[];
  /** Links that already work, drawn solid. */
  joined: { from: string; to: string }[];
  unmappable: boolean;
}

const NODE_POS: Record<string, { x: number; y: number }> = {
  enquiry: { x: 10, y: 26 },
  office: { x: 36, y: 68 },
  field: { x: 63, y: 24 },
  client: { x: 88, y: 70 },
  reporting: { x: 50, y: 6 },
};

function label(jobSystem: JobSystem) {
  const found = JOB_SYSTEMS.find((j) => j.value === jobSystem);
  if (jobSystem === 'none' || jobSystem === 'spreadsheets') return 'The office';
  if (jobSystem === 'other') return 'Your job system';
  return found ? found.label : 'Your job system';
}

export function buildStackMap(a: StackAnswers): StackResult {
  const nodes: Node[] = [
    { id: 'enquiry', label: a.webBuilt === 'none' ? 'Phone and word of mouth' : 'Your website', ...NODE_POS.enquiry },
    { id: 'office', label: label(a.jobSystem), ...NODE_POS.office },
    { id: 'field', label: 'Your engineers', ...NODE_POS.field },
    { id: 'client', label: 'Your clients', ...NODE_POS.client },
    { id: 'reporting', label: 'Reporting', ...NODE_POS.reporting },
  ];

  const breaks: Break[] = [];
  const joined: { from: string; to: string }[] = [];

  // Enquiry to office
  if (a.webBuilt === 'none') {
    breaks.push({ from: 'enquiry', to: 'office', note: 'Every enquiry starts as a phone call someone has to catch' });
  } else if (a.webBuilt === 'vendor') {
    joined.push({ from: 'enquiry', to: 'office' });
  } else {
    breaks.push({ from: 'enquiry', to: 'office', note: 'Enquiries arrive as email and get typed in again by hand' });
  }

  // Office to field
  if (a.fieldApp === 'paper') {
    breaks.push({ from: 'office', to: 'field', note: 'Job sheets go out on paper and come back to be retyped' });
  } else if (a.fieldApp === 'no') {
    breaks.push({ from: 'office', to: 'field', note: 'Engineers are updated by phone, so the system is always behind' });
  } else {
    joined.push({ from: 'office', to: 'field' });
  }

  // Office to client
  if (a.clientLogin === 'no') {
    breaks.push({ from: 'office', to: 'client', note: 'Clients ring to ask where things are, and someone goes and looks' });
  } else {
    joined.push({ from: 'office', to: 'client' });
  }

  // Office to reporting
  if (a.jobSystem === 'none' || a.jobSystem === 'spreadsheets') {
    breaks.push({ from: 'office', to: 'reporting', note: 'Figures are rekeyed into a spreadsheet every month' });
  } else {
    breaks.push({ from: 'office', to: 'reporting', note: 'Reporting is an export, so the numbers are a snapshot, not a view' });
  }

  // Field to client
  if (a.fieldApp === 'yes' && a.clientLogin === 'yes') {
    joined.push({ from: 'field', to: 'client' });
  } else {
    breaks.push({ from: 'field', to: 'client', note: 'What happened on site does not reach the client on its own' });
  }

  // Honest failure: nothing to map.
  const unmappable = a.webBuilt === 'none' && a.jobSystem === 'none' && a.fieldApp === 'paper' && a.teamSize === '1-5';

  return { nodes, breaks, joined, unmappable };
}
