export type VenueKey = 'home' | 'resort';

export interface VenueInfo {
  name: string;
  line1: string;
  line2: string;
  mapsQuery: string;
  mapsUrl: string;
}

export interface WeddingEvent {
  date: string;
  time: string;
  name: string;
  venue: VenueKey;
  main?: boolean;
  hero?: boolean;
}

export interface PersonInfo {
  who: string;
  photo: 'bride' | 'groom';
  intro: string;
}

export interface FamilyBlock {
  h: string;
  t: string;
}

export interface WeddingConfig {
  brideName: string;
  groomName: string;
  kicker: string;
  ganeshHeader: string;
  ganeshLine: string;
  shloka: string[][];
  dateShort: string;
  dateLong: string;
  heroPlace: string;
  countdownTarget: string;
  countdownLabel: string;
  invitation: {
    blessings: string;
    deities: string;
    hosts: string;
    request: string;
    brideLine: string;
    with: string;
    groomLine: string;
    closing: string;
  };
  people: {
    bride: PersonInfo;
    groom: PersonInfo;
  };
  eventsSub: string;
  venues: Record<VenueKey, VenueInfo>;
  events: WeddingEvent[];
  locSub: string;
  mainVenue: VenueKey;
  mapNote: string;
  closing: string;
  familiesBlocks: FamilyBlock[];
  invitationBy: {
    name: string;
    address: string;
    phones: string[];
  };
  footer: string;
  music: {
    src: string;
    volume: number;
  };
}

export const WEDDING: WeddingConfig = {
  brideName: 'Sonakshi',
  groomName: 'Aashish',
  kicker: 'Shubh Vivah',
  ganeshHeader: '॥ श्री गणेशाय नमः ॥',
  ganeshLine: 'With the blessings of Lord Ganesha',
  shloka: [
    ['ॐ वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभः।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'],
    ['विघ्न हरण मंगल करण, गणनायक गणराज।', 'प्रथम निमंत्रण आपको, सकल सुधारें काज॥'],
  ],

  dateShort: '23 January 2027',
  dateLong: 'Saturday, 23rd January 2027',
  heroPlace: 'Stardom Resort, Ajmer Road, Jaipur',
  countdownTarget: '2027-01-23T20:00:00+05:30',
  countdownLabel: 'Swagat Baraat, Saturday 23 January 2027, 8:00 PM',

  invitation: {
    blessings: 'With the divine blessings of',
    deities: 'Shri Radha Govind Ji & Shri Hanuman Ji',
    hosts: 'Mrs. Shikha & Mr. Surendra Agrawal',
    request: 'request the honour of your presence at the wedding of their daughter',
    brideLine: 'Granddaughter of the late Smt. Maya Devi & late Shri Banarasi Lal Ji Agrawal',
    with: 'with',
    groomLine: 'Grandson of Shri Rameshwar Prasad Ji Mittal, Son of Mrs. Renu & Mr. Anil Mittal',
    closing: 'Please grace the joyous occasion with your presence and bless the couple.',
  },

  people: {
    bride: {
      who: 'The bride',
      photo: 'bride',
      intro:
        'Daughter of Mrs. Shikha & Mr. Surendra Agrawal. Granddaughter of the late Smt. Maya Devi & late Shri Banarasi Lal Ji Agrawal.',
    },
    groom: {
      who: 'The groom',
      photo: 'groom',
      intro: 'Son of Mrs. Renu & Mr. Anil Mittal. Grandson of Shri Rameshwar Prasad Ji Mittal.',
    },
  },

  eventsSub: '15 to 23 January 2027, Jaipur',
  venues: {
    home: {
      name: 'At the residence',
      line1: '33, 34 Nand Vihar Colony',
      line2: 'Vaishali Nagar, Jaipur',
      mapsQuery: '33, 34 Nand Vihar Colony, Vaishali Nagar, Jaipur',
      mapsUrl: '',
    },
    resort: {
      name: 'Stardom Resort',
      line1: 'Jaisinghpura Road, Ajmer Road',
      line2: 'Jaipur',
      mapsQuery: 'Stardom Resort, Ajmer Road, Jaipur',
      mapsUrl: '',
    },
  },
  events: [
    { date: '2027-01-15', time: '7:00 AM', name: 'Shri Ganesh Nimantran', venue: 'home' },
    { date: '2027-01-15', time: '3:00 PM', name: 'Baan', venue: 'home' },
    { date: '2027-01-19', time: '9:15 AM', name: 'Sankdi Vinayak', venue: 'home' },
    { date: '2027-01-20', time: '5:00 PM', name: 'Paak', venue: 'home' },
    { date: '2027-01-21', time: '10:00 AM', name: 'Mehendi', venue: 'home' },
    { date: '2027-01-22', time: '11:00 AM', name: 'Bhaat', venue: 'resort' },
    { date: '2027-01-22', time: '3:30 PM', name: 'Sagai & Tilak', venue: 'resort' },
    { date: '2027-01-22', time: '7:00 PM', name: 'Mahila Sangeet', venue: 'resort' },
    { date: '2027-01-22', time: '8:00 PM onwards', name: 'Swaruchi Bhoj', venue: 'resort' },
    { date: '2027-01-23', time: '11:00 AM', name: 'Haldi & Carnival', venue: 'resort', main: true },
    { date: '2027-01-23', time: '8:00 PM', name: 'Swagat Baraat', venue: 'resort', main: true },
    { date: '2027-01-23', time: '8:00 PM onwards', name: 'Swaruchi Bhoj', venue: 'resort', main: true },
    {
      date: '2027-01-23',
      time: 'At the auspicious muhurat',
      name: 'Panigrahan Sanskar',
      venue: 'resort',
      main: true,
      hero: true,
    },
  ],

  locSub: 'Two places, one family',
  mainVenue: 'resort',
  mapNote: 'Directions open in Google Maps. Check the pin against the address before you leave.',

  closing: 'Your presence will make our celebration even more special.',
  familiesBlocks: [
    { h: 'Eagerly awaiting', t: 'Gopal–Sharda · Mahendra–Manju · Surendra–Shikha · Ankit–Sakshi · Tanishk' },
    { h: 'Special request', t: 'Madhu Garg · Rishi–Nidhi · Raghuraj–Mohit Ji · Tina–Sandeep Ji' },
    { h: 'Eager to welcome you', t: 'Mitthan, Mukesh, Ravi, Saloni, Inaya, Itiha & the entire Gopal Parivar' },
    {
      h: 'Maternal family (Nanihal)',
      t: 'Shri Harishankar Ji Modi · Shri Ashok Ji Modi · Shri Kaka Modi–Amisha · Shri Prakhar Modi',
    },
  ],
  invitationBy: {
    name: 'Surendra Agrawal, C.A.',
    address: '33, 34 Nand Vihar Colony, Vaishali Nagar, Jaipur',
    phones: ['+91 98280 75212', '+91 83685 61867'],
  },
  footer: 'Your gracious presence and blessings will make our celebration memorable.',

  music: { src: '', volume: 0.5 },
};
