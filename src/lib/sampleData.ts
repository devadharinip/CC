import type { Item, Claim } from './types';

const day = (offset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().slice(0, 10);
};

export function sampleItems(): Item[] {
  return [
    {
      id: 'itm-1',
      type: 'lost',
      name: 'Black Leather Wallet',
      category: 'Wallets',
      description:
        'A black leather bifold wallet containing my student ID and a metro card. Has a small scratch near the stitching.',
      location: 'Central Library, 2nd Floor',
      date: day(3),
      contact: 'aarav.sharma@college.edu',
      status: 'claimed',
      createdAt: Date.now() - 3 * 86400000,
    },
    {
      id: 'itm-2',
      type: 'found',
      name: 'Dark Brown Wallet',
      category: 'Wallets',
      description:
        'Found a brown leather wallet with a few cards inside, including what looks like a student ID. Stitching worn near one corner.',
      location: 'Central Library, Reading Hall',
      date: day(2),
      contact: 'priya.verma@college.edu',
      status: 'open',
      createdAt: Date.now() - 2 * 86400000,
    },
    {
      id: 'itm-3',
      type: 'lost',
      name: 'Blue Hydro Flask Bottle',
      category: 'Accessories',
      description:
        'Steel water bottle, matte blue finish, with a few stickers on it including one of a mountain.',
      location: 'Engineering Block, Room 204',
      date: day(4),
      contact: 'rahul.mehta@college.edu',
      status: 'resolved',
      createdAt: Date.now() - 4 * 86400000,
    },
    {
      id: 'itm-4',
      type: 'found',
      name: 'Steel Water Bottle with Stickers',
      category: 'Accessories',
      description:
        'Blue matte steel bottle covered in stickers. One shows a mountain range. Left outside Room 204.',
      location: 'Engineering Block, Room 204',
      date: day(3),
      contact: 'neha.patel@college.edu',
      status: 'resolved',
      createdAt: Date.now() - 3 * 86400000,
    },
    {
      id: 'itm-5',
      type: 'lost',
      name: 'White iPhone 13',
      category: 'Electronics',
      description:
        'White iPhone 13 with a clear case and a cracked screen protector at the top left. Wallpaper is a sunset photo.',
      location: 'Main Cafeteria',
      date: day(1),
      contact: 'sana.khan@college.edu',
      status: 'open',
      createdAt: Date.now() - 1 * 86400000,
    },
    {
      id: 'itm-6',
      type: 'found',
      name: 'iPhone with Clear Case',
      category: 'Electronics',
      description:
        'White smartphone found on a cafeteria table near the window. Clear case, screen protector slightly cracked at one corner.',
      location: 'Main Cafeteria, Window Seats',
      date: day(1),
      contact: 'vikram.rao@college.edu',
      status: 'open',
      createdAt: Date.now() - 6 * 3600000,
    },
    {
      id: 'itm-7',
      type: 'lost',
      name: 'Physics Textbook (Resnick)',
      category: 'Books',
      description:
        'Fundamentals of Physics by Resnick, 6th edition, with my initials "A.S." written inside the cover and yellow highlights in chapter 5.',
      location: 'Auditorium, Row F',
      date: day(5),
      contact: 'aarav.sharma@college.edu',
      status: 'open',
      createdAt: Date.now() - 5 * 86400000,
    },
    {
      id: 'itm-8',
      type: 'found',
      name: 'Hardcover Physics Book',
      category: 'Books',
      description:
        'Resnick physics textbook left on the floor of the auditorium after the seminar. Has highlighting in the middle chapters.',
      location: 'Main Auditorium',
      date: day(4),
      contact: 'devika.nair@college.edu',
      status: 'open',
      createdAt: Date.now() - 4 * 86400000,
    },
    {
      id: 'itm-9',
      type: 'found',
      name: 'Set of Keys on Carabiner',
      category: 'Other',
      description:
        'Three keys on a small black carabiner with a red keychain. Handed in after morning classes.',
      location: 'Admin Office, Block A',
      date: day(2),
      contact: 'office@college.edu',
      status: 'open',
      createdAt: Date.now() - 2 * 86400000,
    },
  ];
}

export function sampleClaims(): Claim[] {
  return [
    {
      id: 'clm-1',
      itemId: 'itm-2',
      lostItemId: 'itm-1',
      claimantName: 'Aarav Sharma',
      claimantContact: 'aarav.sharma@college.edu',
      reason:
        'This is my wallet - my student ID and metro card are inside, and the stitching near the corner came loose last week.',
      status: 'pending',
      createdAt: Date.now() - 12 * 3600000,
    },
  ];
}
