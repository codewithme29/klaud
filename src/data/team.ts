import type { TeamMemberData } from '@/types/content';
import naliniImg from '@/assets/images/nalini.png';
import vinayImg from '@/assets/images/vinay.png';
import girishImg from '@/assets/images/girish.png';

export const team: TeamMemberData[] = [
  {
    id: 'nalini-srivastava',
    name: 'Mrs. Nalini Srivastava',
    role: 'Managing Director',
    bio: 'Mrs. Nalini Srivastava brings over a decade of leadership experience in the verification and investigation industry. With a dual Master\'s degree and a deep understanding of operational excellence, she has been instrumental in shaping KAPI KAVACH into a trusted name in the verification sector. Her strategic vision and commitment to quality have driven the company\'s growth across 11+ states.',
    professionalBg:[],
    image: naliniImg,
    qualifications: ['Dual MA', 'Certified Investigation Professional'],
    experience: '10+ Years',
    executive: true,
    order: 1,
  },
  {
    id: 'vinay-srivastava',
    name: 'Mr. Vinay Kumar Srivastava',
    role: 'Director',
    bio: 'Mr. Vinay Kumar Srivastava is a seasoned professional with over 25 years of experience in verification, investigation, and risk management. Holding an MBA in HR & Marketing, he brings unparalleled expertise in building client relationships and delivering operational excellence. His leadership has been pivotal in establishing KAPI KAVACH as a preferred partner for BFSI clients.',
    professionalBg:[],
    image: vinayImg,
    qualifications: ['MBA - HR & Marketing', 'Certified Risk Management Professional'],
    experience: '25+ Years',
    executive: true,
    order: 2,
  },
   {
    id: 'girish-chandra-srivastava',
    name: 'Er. Girish Chandra Srivastava',
    role: 'Sr. Consultants (Greenexe Consulting)',
    bio: 'A seasoned engineering and operations professional with 30 years of industrial experience in plant operations, manufacturing management, process improvement and team leadership. A Mechanical Chartered Engineer and Senior Consultant in Lean Manufacturing, with extensive experience in operational efficiency, production management and workforce development. Skilled in team training, motivation, performance improvement and building effective teams to achieve organizational goals.',
    professionalBg:["Former Plant Head – M/s Autoprofiles Ltd., Lucknow ","Former Unit Head – Kanpur Plastipack Ltd, Kanpur" ,"Senior Consultant – Lean Manufacturing "],
    image: girishImg,
    qualifications: ['B.Tech ( Mechanical ), MIE, C Engg.', 'MCE ( India )', 'FIIV ( Pune)', 'FIIPE ( Bangalore)', 'MIAENG ( Hong Kong)'],
    experience: '30+ Years',
    executive: true,
    order: 3,
  },

];
