import type { ChecklistSection } from '../types'

export const checklistSections: ChecklistSection[] = [
  {
    id: 'S1',
    title: '1. Tote Seating and Replacement',
    items: [
      { id: '1.1', text: 'Empty tote slid into slot PAST THE LIP (bin sensor flag engaged)' },
      { id: '1.2', text: 'New tote scanned (tote ID then slot ID) before moving on' },
      { id: '1.3', text: 'Solid GREEN light confirmed after scan before walking away' },
      { id: '1.4', text: 'Full tote placed on LOWER conveyor (not stacked on floor)' },
      { id: '1.5', text: 'Replacement tote sourced from buffer area (proper 5S location)' },
      { id: '1.6', text: 'Two hands used for tote lifting (handles gripped firmly)' },
      { id: '1.7', text: 'Scanner in wrist strap/harness during lift (not handheld)' },
    ],
  },
  {
    id: 'S2',
    title: '2. Blue/Purple Light Response',
    items: [
      { id: '2.1', text: 'AA responds to BLUE flashing light within 30 seconds' },
      { id: '2.2', text: 'AA monitors PURPLE lights (anticipating next blue)' },
      { id: '2.3', text: 'No blue lights left unattended for more than 1 minute' },
      { id: '2.4', text: 'AA working both walls (not just one side)' },
    ],
  },
  {
    id: 'S3',
    title: '3. Jam/Kickout Handling',
    items: [
      { id: '3.1', text: 'GRABBER TOOL used for jams (hands never inside machine)' },
      { id: '3.2', text: 'Orange lights addressed (iBOT Failed to Unload cleared)' },
      { id: '3.3', text: 'Chutes inspected intermittently for stuck items' },
      { id: '3.4', text: 'MHE kickout items sorted into BOTTOM tote, Column A' },
      { id: '3.5', text: 'Kickout tote NEVER removed from machine' },
      { id: '3.6', text: 'No items re-injected from kickout tote' },
    ],
  },
  {
    id: 'S4',
    title: '4. Tote Quality and Overfill Prevention',
    items: [
      { id: '4.1', text: 'Totes visually inspected for overfilling on both walls' },
      { id: '4.2', text: 'Items tetrised forward using grabber when needed' },
      { id: '4.3', text: 'No overfilled totes placed on outbound conveyance' },
      { id: '4.4', text: 'Totes stacked max 5 HIGH (not exceeding limit)' },
    ],
  },
  {
    id: 'S5',
    title: '5. Safety Compliance',
    items: [
      { id: '5.1', text: 'Hair secured above shoulders' },
      { id: '5.2', text: 'Hands never on conveyance' },
      { id: '5.3', text: 'Proper lifting: bend at knees, turn not twist' },
      { id: '5.4', text: 'Totes kept in power zone during transport' },
      { id: '5.5', text: 'No excessive reaching into machine' },
      { id: '5.6', text: 'E-Stop locations known (ask AA to point them out)' },
    ],
  },
  {
    id: 'S6',
    title: '6. Station Readiness',
    items: [
      { id: '6.1', text: 'RF scanner logged into Tote Wrangle (1111) or Manual Sort' },
      { id: '6.2', text: 'Grabber tool present and accessible' },
      { id: '6.3', text: 'Empty tote supply available (feed line or buffer)' },
      { id: '6.4', text: 'Sideline freight locations clear and labeled' },
    ],
  },
]

export const TOTAL_ITEMS = 31
