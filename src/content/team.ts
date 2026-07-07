import type { TeamMember } from '@/lib/types';

/**
 * Team (spec Section 2 / 3). Names, roles, and bios are client-approved for
 * public use. Headshots are still a visual asset follow-up — the portrait images
 * are labelled placeholders until real photos are supplied (the team list renders
 * names/roles/bios as text, so no placeholder photo is shown in the meantime).
 */
const pendingPhoto = (name: string) => ({
  src: '/images/placeholder-portrait.svg',
  alt: `Portrait of ${name}`,
  placeholder: true,
});

export const leadership: TeamMember[] = [
  {
    slug: 'parveez-ahmad',
    name: 'Parveez Ahmad',
    role: 'Project Manager · Scrum Master · Partner',
    bio: 'Leads delivery and programme management across Odoo and custom engagements.',
    photo: pendingPhoto('Parveez Ahmad'),
    publishApproved: true,
  },
  {
    slug: 'aubaid-hussain',
    name: 'Aubaid Hussain',
    role: 'Senior Manager, HR',
    bio: 'Leads people operations and staffing.',
    photo: pendingPhoto('Aubaid Hussain'),
    publishApproved: true,
  },
];

export const team: TeamMember[] = [
  {
    slug: 'jahangeer-aziz',
    name: 'Jahangeer Aziz',
    role: 'Senior Odoo Functional Consultant',
    bio: 'Functional Odoo configuration across finance, inventory, and operations.',
    photo: pendingPhoto('Jahangeer Aziz'),
    publishApproved: true,
  },
  {
    slug: 'najmu-saqib',
    name: 'Najmu Saqib',
    role: 'Network Engineer',
    bio: 'Infrastructure, hosting, and network operations.',
    photo: pendingPhoto('Najmu Saqib'),
    publishApproved: true,
  },
  {
    slug: 'ausif-rth',
    name: 'Ausif RTH',
    role: 'MERN Stack Developer',
    bio: 'Full-stack web application development on the MERN stack.',
    photo: pendingPhoto('Ausif RTH'),
    publishApproved: true,
  },
  {
    slug: 'mohammad-danish-moona',
    name: 'Mohammad Danish Moona',
    role: 'SaaS & Odoo Functional Analyst',
    bio: 'Functional analysis across SaaS and Odoo implementations.',
    photo: pendingPhoto('Mohammad Danish Moona'),
    publishApproved: true,
  },
  {
    slug: 'aaqib-bashir-mir',
    name: 'Aaqib Bashir Mir',
    role: 'Salesforce Developer & Administrator · Web Developer',
    bio: 'Salesforce development and administration, plus web development.',
    photo: pendingPhoto('Aaqib Bashir Mir'),
    publishApproved: true,
  },
  {
    slug: 'mir-zahid-mohammad',
    name: 'Mir Zahid Mohammad',
    role: 'Team Member',
    bio: 'Part of the GoExalt System delivery team.',
    photo: pendingPhoto('Mir Zahid Mohammad'),
    publishApproved: true,
  },
];

export const allPeople = [...leadership, ...team];
