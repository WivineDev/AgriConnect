import type { AdminUser, FarmerApplication, ModerationProduct } from '../types/admin.types'

export const initialAdminUsers: AdminUser[] = [
  { id:'usr-01', name:'Marie Uwase', email:'marie.uwase@email.com', phone:'+250 788 456 210', role:'Farmer', district:'Nyagatare', joined:'12 Jun 2026', status:'Active', verification:'Verified', image:'/images/farmers/marie-uwase.png' },
  { id:'usr-02', name:'Jean Mugisha', email:'jean.mugisha@email.com', phone:'+250 788 123 456', role:'Buyer', district:'Kigali', joined:'11 Jun 2026', status:'Active', verification:null, image:'/images/farmers/jean.jpg' },
  { id:'usr-03', name:'Emmanuel Niyonzima', email:'emmanuel.n@email.com', phone:'+250 788 245 671', role:'Farmer', district:'Musanze', joined:'11 Jun 2026', status:'Active', verification:'Pending', image:'/images/farmers/eric.jpg' },
  { id:'usr-04', name:'Grace Mukamana', email:'grace.m@email.com', phone:'+250 788 345 671', role:'Buyer', district:'Huye', joined:'10 Jun 2026', status:'Active', verification:null, image:'/images/farmers/claudine.jpg' },
  { id:'usr-05', name:'Claudine Mutesi', email:'claudine.m@email.com', phone:'+250 788 245 671', role:'Farmer', district:'Gicumbi', joined:'09 Jun 2026', status:'Active', verification:'Pending', image:'/images/farmers/claudine.jpg' },
  { id:'usr-06', name:'Patrick Habimana', email:'patrick.h@email.com', phone:'+250 788 678 901', role:'Buyer', district:'Kigali', joined:'08 Jun 2026', status:'Suspended', verification:null, image:'/images/farmers/jean.jpg' },
  { id:'usr-07', name:'Eric Nkurunziza', email:'eric.n@email.com', phone:'+250 788 987 654', role:'Farmer', district:'Rubavu', joined:'07 Jun 2026', status:'Active', verification:'Verified', image:'/images/farmers/eric.jpg' },
  { id:'usr-08', name:'Alice Ingabire', email:'alice.i@email.com', phone:'+250 788 333 221', role:'Administrator', district:'Kigali', joined:'06 Jun 2026', status:'Active', verification:null, image:'/images/farmers/marie.jpg' },
  { id:'usr-09', name:'Jean Baptiste', email:'jean.baptiste@email.com', phone:'+250 788 111 222', role:'Farmer', district:'Musanze', joined:'05 Jun 2026', status:'Active', verification:'Verified', image:'/images/farmers/jean.jpg' },
  { id:'usr-10', name:'Alice Mukamana', email:'alice.m@email.com', phone:'+250 788 222 333', role:'Buyer', district:'Huye', joined:'04 Jun 2026', status:'Active', verification:null, image:'/images/farmers/claudine.jpg' },
  { id:'usr-11', name:'Eric Niyonzima', email:'eric.niyonzima@email.com', phone:'+250 788 333 444', role:'Farmer', district:'Rubavu', joined:'03 Jun 2026', status:'Active', verification:'Pending', image:'/images/farmers/eric.jpg' },
  { id:'usr-12', name:'Kigali Fresh Market', email:'orders@kigalifresh.rw', phone:'+250 788 444 555', role:'Buyer', district:'Kigali', joined:'02 Jun 2026', status:'Active', verification:null, image:'/images/farmers/marie.jpg' },
  { id:'usr-13', name:'Gisagara Cooperative', email:'info@gisagara.rw', phone:'+250 788 555 666', role:'Farmer', district:'Gisagara', joined:'01 Jun 2026', status:'Active', verification:'Verified', image:'/images/farmers/jean.jpg' },
  { id:'usr-14', name:'Musanze Food Traders', email:'hello@musanzefoods.rw', phone:'+250 788 666 777', role:'Buyer', district:'Musanze', joined:'31 May 2026', status:'Active', verification:null, image:'/images/farmers/eric.jpg' },
  { id:'usr-15', name:'Nyagatare Growers', email:'growers@nyagatare.rw', phone:'+250 788 777 888', role:'Farmer', district:'Nyagatare', joined:'30 May 2026', status:'Active', verification:'Pending', image:'/images/farmers/marie-uwase.png' },
  { id:'usr-16', name:'Operations Team', email:'ops@agriconnect.rw', phone:'+250 788 888 999', role:'Administrator', district:'Kigali', joined:'29 May 2026', status:'Active', verification:null, image:'/images/farmers/marie.jpg' },
]

const documents = [
  { id:'identity', name:'Identity document', metadata:'PDF · 1.2 MB · View →' },
  { id:'registration', name:'Farm registration', metadata:'PDF · 840 KB · View →' },
]
const firstApplications: FarmerApplication[] = [
  { id:'AVF-0241', name:'Claudine Mutesi', farmName:'Gicumbi Dairy Farm', district:'Gicumbi', sector:'Byumba', phone:'+250 788 245 671', farmType:'Individual farmer', products:'Fresh milk, dairy cattle', farmSize:'4.5 hectares', submitted:'Today, 09:42', status:'Pending review', documents, image:'/images/farmers/claudine.jpg' },
  { id:'AVF-0240', name:'Emmanuel Niyonzima', farmName:'Musanze Vegetables', district:'Musanze', sector:'Muhoza', phone:'+250 788 334 120', farmType:'Family farm', products:'Vegetables', farmSize:'2.8 hectares', submitted:'Today, 08:15', status:'Pending review', documents, image:'/images/farmers/eric.jpg' },
  { id:'AVF-0239', name:'Gisagara Cooperative', farmName:'Gisagara Cooperative', district:'Gisagara', sector:'Save', phone:'+250 788 113 225', farmType:'Cooperative', products:'Grains', farmSize:'18 hectares', submitted:'Yesterday, 16:30', status:'Under review', documents, image:'/images/farmers/jean.jpg' },
  { id:'AVF-0238', name:'Eric Nkurunziza', farmName:'Fresh Harvest Farm', district:'Rubavu', sector:'Gisenyi', phone:'+250 788 223 318', farmType:'Individual farmer', products:'Fruits', farmSize:'3.2 hectares', submitted:'Yesterday, 14:08', status:'Pending review', documents, image:'/images/farmers/eric.jpg' },
  { id:'AVF-0237', name:'Nyagatare Growers', farmName:'Nyagatare Growers', district:'Nyagatare', sector:'Nyagatare', phone:'+250 788 449 780', farmType:'Cooperative', products:'Vegetables', farmSize:'12 hectares', submitted:'11 Jun, 10:24', status:'Pending review', documents, image:'/images/farmers/marie-uwase.png' },
]
export const initialApplications: FarmerApplication[] = [
  ...firstApplications,
  ...Array.from({ length: 19 }, (_, index) => {
    const source = firstApplications[index % firstApplications.length]
    return { ...source, id:`AVF-${String(236-index).padStart(4,'0')}`, name:`Farmer Applicant ${index + 6}`, farmName:`Harvest Farm ${index + 6}`, status:'Pending review' as const, submitted:`${10-index%9} Jun, 11:20` }
  }),
]

const moderationFirstPage: ModerationProduct[] = [
  { id:'AG-8296', name:'Fresh vine tomatoes', farmer:'Marie Uwase', farm:'Uwase Family Farm', category:'Vegetables', description:'Bright, fully ripened vine tomatoes, carefully harvested and sorted for the freshest flavour.', image:'/images/products/tomatoes.png', price:1200, unit:'kg', quantity:250, district:'Nyagatare, Eastern Province', submitted:'12 Jun 2026', status:'Pending review' },
  { id:'AG-8295', name:'Hass avocados', farmer:'Eric Nkurunziza', farm:'Fresh Harvest Farm', category:'Fruits', description:'Creamy Hass avocados harvested at the right maturity and selected for quality.', image:'/images/products/avocados.png', price:1800, unit:'kg', quantity:180, district:'Rubavu, Western Province', submitted:'12 Jun 2026', status:'Pending review' },
  { id:'AG-8294', name:'Irish potatoes', farmer:'Emmanuel N.', farm:'Musanze Vegetables', category:'Tubers', description:'Freshly dug Irish potatoes, sorted and ready for wholesale orders.', image:'/images/products/potatoes.png', price:650, unit:'kg', quantity:500, district:'Musanze, Northern Province', submitted:'12 Jun 2026', status:'Pending review' },
  { id:'AG-8293', name:'Red kidney beans', farmer:'Gisagara Coop.', farm:'Gisagara Cooperative', category:'Grains', description:'Clean, dry red kidney beans grown using sustainable farming practices.', image:'/images/products/beans.png', price:1500, unit:'kg', quantity:120, district:'Gisagara, Southern Province', submitted:'12 Jun 2026', status:'Pending review' },
  { id:'AG-8292', name:'Organic tomatoes', farmer:'Nyagatare Growers', farm:'Nyagatare Growers', category:'Vegetables', description:'Naturally grown tomatoes with no synthetic pesticide use.', image:'/images/products/tomatoes.jpg', price:1100, unit:'kg', quantity:300, district:'Nyagatare, Eastern Province', submitted:'11 Jun 2026', status:'Pending review' },
]
export const initialModerationProducts: ModerationProduct[] = [
  ...moderationFirstPage,
  ...Array.from({ length: 13 }, (_, index) => {
    const source = moderationFirstPage[index % moderationFirstPage.length]
    return { ...source, id:`AG-${8291-index}`, name:`Seasonal ${source.name.toLowerCase()} ${index+1}`, status:'Pending review' as const }
  }),
]
