export type Lead = { firstName: string; email: string; phone: string; smsConsent: boolean };

// Not connected yet. Until it is, the form says that nothing was sent.
// To connect: make sendLead create the contact in HighLevel, throw if that fails, and set connected to true.
// The page then goes to links.thankYou by itself, only after sendLead succeeds.
export const connected: boolean = false;

export async function sendLead(lead: Lead): Promise<void> {
  throw new Error(`The form is not connected, so ${lead.email ? 'this signup' : 'nothing'} was not sent.`);
}
