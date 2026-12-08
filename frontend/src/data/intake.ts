export interface IntakeNote {
  id: string;
  title: string;
  body: string;
  from: string;
  project: string;
  time: string;
}

export const INTAKE_NOTES: IntakeNote[] = [
  {
    id: 'n1',
    title: 'Client wants invoice PDF logo bigger',
    body: 'Finance team at CloudHouse ERP asked if the logo on generated invoice PDFs can be made larger — current one is hard to read when printed.',
    from: 'Priya Menon (Admin)',
    project: 'CloudHouse ERP',
    time: '2 hr ago',
  },
  {
    id: 'n2',
    title: 'Urgent: checkout button unresponsive on mobile Safari',
    body: 'Client Portal client reported the Pay Now button does nothing on iPhone Safari during checkout. Needs a look before end of week.',
    from: 'Asha Shah (Tester)',
    project: 'Client Portal',
    time: '5 hr ago',
  },
];
