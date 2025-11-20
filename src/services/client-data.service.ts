import { Injectable, signal } from '@angular/core';
import { Client, ClientStatus, LeadSource, Service, Note, Task } from '../models/client.model';

// Helper function to generate a random date in the last year
const randomDateLastYear = () => {
  const end = new Date();
  const start = new Date();
  start.setFullYear(start.getFullYear() - 1);
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

const leadSources: LeadSource[] = ['Facebook', 'Google', 'Referral', 'Website', 'Other'];
const services: (Service | null)[] = ['SEO', 'Social Media', 'Web Development', 'PPC', 'Content Marketing', null];
const randomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

@Injectable({
  providedIn: 'root',
})
export class ClientDataService {
  private clients: Client[] = [
    { id: 1, name: 'Rahim Sheikh', email: 'rahim.sheikh@example.com', phone: '01712345678', facebook: 'https://facebook.com/rahim', website: 'https://rahim-ecom.com', status: 'Active Client', joinedDate: randomDateLastYear(), leadSource: 'Facebook', serviceOfInterest: 'Social Media', nextFollowUp: new Date(Date.now() + 10 * 24 * 3600 * 1000), notes: [{date: new Date(Date.now() - 5 * 24 * 3600 * 1000), text: 'Discussed Q3 campaign.'}, {date: new Date(), text: 'Followed up on progress.'}], tasks: [{id: 1, description: 'Send Q3 report', completed: false}, {id: 2, description: 'Prepare new ad creatives', completed: true}], tags: ['High Priority', 'Existing Client'], conversationSummary: 'Discussed Q3 campaign performance on Messenger. Client is happy with the results and wants to increase the budget for next quarter. Follow-up scheduled.' },
    { id: 2, name: 'Karina Chowdhury', email: 'karina.c@example.com', phone: '01812345679', facebook: 'https://facebook.com/karina', website: 'https://karinastyles.com', status: 'Active Client', joinedDate: randomDateLastYear(), leadSource: 'Website', serviceOfInterest: 'Web Development', nextFollowUp: new Date(Date.now() + 15 * 24 * 3600 * 1000), notes: [{date: new Date(), text: 'Finalizing website design.'}], tasks: [], tags: ['High Priority'] },
    { id: 3, name: 'Abdullah Al Mamun', email: 'mamun.abd@example.com', phone: '01912345680', facebook: 'https://facebook.com/mamun', website: null, status: 'Potential', joinedDate: randomDateLastYear(), leadSource: 'Referral', serviceOfInterest: 'SEO', nextFollowUp: new Date(Date.now() + 2 * 24 * 3600 * 1000), notes: [{date: new Date(), text: 'Sent proposal, waiting for response.'}], tasks: [{id: 1, description: 'Follow up on proposal', completed: false}], tags: ['Needs Proposal'], conversationSummary: 'Reached out on Facebook. Expressed interest in SEO services. Sent our package details and a proposal. Waiting for their feedback.' },
    { id: 4, name: 'Faria Islam', email: 'faria.islam@example.com', phone: '01612345681', facebook: null, website: 'https://fariablogs.com', status: 'Potential', joinedDate: randomDateLastYear(), leadSource: 'Google', serviceOfInterest: 'Content Marketing', nextFollowUp: new Date(Date.now() + 7 * 24 * 3600 * 1000), notes: [], tasks: [], tags: [] },
    { id: 5, name: 'Jamil Ahmed', email: 'j.ahmed@example.com', phone: '01512345682', facebook: 'https://facebook.com/jamil', website: 'https://jamils-garage.com', status: 'Potential', joinedDate: randomDateLastYear(), leadSource: 'Facebook', serviceOfInterest: 'PPC', nextFollowUp: new Date(Date.now() - 2 * 24 * 3600 * 1000), notes: [{date: new Date(), text: 'Needs a quote for Google Ads.'}], tasks: [{id: 1, description: 'Prepare Google Ads quote', completed: false}], tags: [], conversationSummary: 'Inquired about Google Ads management via Messenger. Sent a preliminary quote. Scheduled a call to discuss details.' },
    { id: 6, name: 'Sadia Afrin', email: 'sadia.a@example.com', phone: '01312345683', facebook: 'https://facebook.com/sadia', website: null, status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Other', serviceOfInterest: 'Social Media', nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 7, name: 'Imran Khan', email: 'imran.k@example.com', phone: '01412345684', facebook: 'https://facebook.com/imran', website: 'https://imrankhan.dev', status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Google', serviceOfInterest: 'Web Development', nextFollowUp: null, notes: [{date: new Date(), text: 'Initial contact made.'}], tasks: [], tags: [] },
    { id: 8, name: 'Nusrat Jahan', email: 'nusrat.j@example.com', phone: '01723456789', facebook: null, website: null, status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Referral', serviceOfInterest: null, nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 9, name: 'Tanvir Hasan', email: 't.hasan@example.com', phone: '01823456790', facebook: 'https://facebook.com/tanvir', website: 'https://hasan-consulting.com', status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Website', serviceOfInterest: 'SEO', nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 10, name: 'Ayesha Siddika', email: 'ayesha.s@example.com', phone: '01923456791', facebook: 'https://facebook.com/ayesha', website: null, status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Facebook', serviceOfInterest: 'Social Media', nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 11, name: 'Mehedi Hasan', email: 'mehedi.h@example.com', phone: '01623456792', facebook: null, website: 'https://mehedi-designs.com', status: 'New Lead', joinedDate: new Date(), leadSource: 'Google', serviceOfInterest: 'Web Development', nextFollowUp: new Date(Date.now() + 1 * 24 * 3600 * 1000), notes: [{date: new Date(), text: 'Just joined today.'}], tasks: [], tags: [] },
    { id: 12, name: 'Sharmin Akter', email: 'sharmin.a@example.com', phone: '01523456793', facebook: 'https://facebook.com/sharmin', website: null, status: 'New Lead', joinedDate: new Date(), leadSource: 'Referral', serviceOfInterest: 'PPC', nextFollowUp: null, notes: [{date: new Date(), text: 'Also joined today.'}], tasks: [{id: 1, description: 'Discount Offered', completed: false}], tags: [] },
    { id: 13, name: 'Rashedul Islam', email: 'rashedul.i@example.com', phone: '01323456794', facebook: 'https://facebook.com/rashedul', website: 'https://rashedul-media.com', status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Other', serviceOfInterest: 'Content Marketing', nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 14, name: 'Sanjida Khatun', email: 'sanjida.k@example.com', phone: '01423456795', facebook: null, website: null, status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Facebook', serviceOfInterest: null, nextFollowUp: null, notes: [{date: new Date(), text: 'Interested in a package deal.'}], tasks: [], tags: [] },
    { id: 15, name: 'Asif Iqbal', email: 'asif.iqbal@example.com', phone: '01734567890', facebook: 'https://facebook.com/asif', website: 'https://iqbal-tech.com', status: 'Potential', joinedDate: randomDateLastYear(), leadSource: 'Google', serviceOfInterest: 'Web Development', nextFollowUp: new Date(Date.now() + 3 * 24 * 3600 * 1000), notes: [], tasks: [], tags: [] },
    { id: 16, name: 'Fatima Tuz Zohra', email: 'fatima.z@example.com', phone: '01834567891', facebook: 'https://facebook.com/fatima', website: null, status: 'Potential', joinedDate: randomDateLastYear(), leadSource: 'Website', serviceOfInterest: 'SEO', nextFollowUp: new Date(Date.now() + 12 * 24 * 3600 * 1000), notes: [{date: new Date(), text: 'Follow up after Eid.'}], tasks: [], tags: [] },
    { id: 17, name: 'Kamrul Hasan', email: 'kamrul.h@example.com', phone: '01934567892', facebook: null, website: null, status: 'Not Qualified', joinedDate: randomDateLastYear(), leadSource: 'Other', serviceOfInterest: null, nextFollowUp: null, notes: [{date: new Date(), text: 'Budget too low.'}], tasks: [], tags: [] },
    { id: 18, name: 'Sumaiya Rahman', email: 'sumaiya.r@example.com', phone: '01634567893', facebook: 'https://facebook.com/sumaiya', website: 'https://sumaiya-crafts.com', status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Facebook', serviceOfInterest: 'Social Media', nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 19, name: 'Zahid Hasan', email: 'zahid.h@example.com', phone: '01534567894', facebook: null, website: null, status: 'Not Qualified', joinedDate: randomDateLastYear(), leadSource: 'Google', serviceOfInterest: 'PPC', nextFollowUp: null, notes: [{date: new Date(), text: 'Not a good fit for our services.'}], tasks: [], tags: [] },
    { id: 20, name: 'Afroza Begum', email: 'afroza.b@example.com', phone: '01334567895', facebook: 'https://facebook.com/afroza', website: null, status: 'New Lead', joinedDate: randomDateLastYear(), leadSource: 'Referral', serviceOfInterest: 'Content Marketing', nextFollowUp: null, notes: [], tasks: [], tags: [] },
    { id: 21, name: 'Blacklisted Lead', email: 'blacklist@example.com', phone: '01122334455', facebook: null, website: null, status: 'Blacklist', joinedDate: randomDateLastYear(), leadSource: 'Other', serviceOfInterest: null, nextFollowUp: null, notes: [{date: new Date(), text: 'Marked as not suitable for business.'}], tasks: [], tags: [] },
    ...Array.from({ length: 29 }, (_, i) => ({
      id: 22 + i,
      name: `Lead Person ${i + 1}`,
      email: `lead.${i+1}@example.com`,
      phone: `01${Math.floor(100000000 + Math.random() * 900000000)}`,
      facebook: `https://facebook.com/lead${i+1}`,
      website: Math.random() > 0.5 ? `https://lead${i+1}.com` : null,
      status: randomElement<ClientStatus>(['New Lead', 'Potential', 'Not Qualified', 'Blacklist']),
      joinedDate: randomDateLastYear(),
      leadSource: randomElement(leadSources),
      serviceOfInterest: randomElement(services),
      nextFollowUp: Math.random() > 0.7 ? new Date(Date.now() + (i+1) * 24 * 3600 * 1000) : null,
      notes: Math.random() > 0.8 ? [{ date: randomDateLastYear(), text: `This is a sample note for lead ${i+1}.` }] : [],
      tasks: [],
      tags: Math.random() > 0.9 ? ['Needs Follow-up'] : [],
    }))
  ];

  private clientsSignal = signal<Client[]>(this.clients);

  getClients() {
    return this.clientsSignal.asReadonly();
  }

  updateClient(updatedClient: Client) {
    this.clientsSignal.update(clients => 
      clients.map(c => c.id === updatedClient.id ? updatedClient : c)
    );
  }

  addClient(clientData: { name: string, email: string, phone: string, facebook: string | null, website: string | null, problemDetails: string }) {
    this.clientsSignal.update(clients => {
      const newId = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
      const newClient: Client = {
        id: newId,
        name: clientData.name,
        email: clientData.email,
        phone: clientData.phone,
        facebook: clientData.facebook || null,
        website: clientData.website || null,
        status: 'New Lead',
        joinedDate: new Date(),
        leadSource: 'Website', // Default source for form submissions
        serviceOfInterest: null,
        nextFollowUp: null,
        notes: [{ date: new Date(), text: 'Lead submitted via web form.' }],
        tasks: [],
        tags: [],
        problemDetails: clientData.problemDetails,
      };
      return [...clients, newClient];
    });
  }
}