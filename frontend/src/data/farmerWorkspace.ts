import type { FarmerInquiry, FarmerProduct, InquiryStatus } from '../types/farmer.types'

export const initialFarmerProducts: FarmerProduct[] = [
  { id: 'prd-012', name: 'Fresh tomatoes', category: 'Vegetables', code: 'PRD-012', price: 800, unit: 'kg', quantity: 450, status: 'Active', updated: 'Today, 09:30', image: '/images/products/tomatoes.png', description: 'Freshly harvested, hand-picked Roma tomatoes from our Nyagatare farm.', location: 'Nyagatare, Eastern Province', views: 982, inquiries: 18 },
  { id: 'prd-011', name: 'Hass avocados', category: 'Fruits', code: 'PRD-011', price: 1200, unit: 'kg', quantity: 180, status: 'Active', updated: 'Today, 08:20', image: '/images/products/avocados.png', description: 'Creamy Hass avocados, carefully harvested and sorted.', location: 'Rulindo, Northern Province', views: 746, inquiries: 12 },
  { id: 'prd-010', name: 'Irish potatoes', category: 'Tubers', code: 'PRD-010', price: 500, unit: 'kg', quantity: 1200, status: 'Active', updated: 'Yesterday', image: '/images/products/potatoes.png', description: 'Clean, well-sized Irish potatoes harvested in Musanze.', location: 'Musanze, Northern Province', views: 508, inquiries: 8 },
  { id: 'prd-009', name: 'Red kidney beans', category: 'Grains & pulses', code: 'PRD-009', price: 1500, unit: 'kg', quantity: 25, status: 'Low stock', updated: 'Yesterday', image: '/images/products/beans.png', description: 'Cleaned and sorted red kidney beans.', location: 'Huye, Southern Province', views: 322, inquiries: 6 },
  { id: 'prd-008', name: 'Tomatoes – Grade B', category: 'Vegetables', code: 'PRD-008', price: 550, unit: 'kg', quantity: 0, status: 'Out of stock', updated: '18 Jun 2025', image: '/images/products/tomatoes.png', description: 'Grade B tomatoes for processing and cooking.', location: 'Nyagatare, Eastern Province', views: 218, inquiries: 3 },
  { id: 'prd-007', name: 'New season avocados', category: 'Fruits', code: 'PRD-007', price: null, unit: 'kg', quantity: 0, status: 'Draft', updated: '17 Jun 2025', image: '/images/products/avocados.png', description: 'New season avocado listing.', location: 'Rulindo, Northern Province', views: 0, inquiries: 0 },
  { id: 'prd-006', name: 'Fresh leafy greens', category: 'Vegetables', code: 'PRD-006', price: 700, unit: 'kg', quantity: 280, status: 'Active', updated: '16 Jun 2025', image: '/images/products/cabbages.jpg', description: 'Fresh leafy greens harvested in season.', location: 'Musanze, Northern Province', views: 190, inquiries: 4 },
  { id: 'prd-005', name: 'Sweet potatoes', category: 'Tubers', code: 'PRD-005', price: 650, unit: 'kg', quantity: 620, status: 'Active', updated: '15 Jun 2025', image: '/images/products/sweet-potatoes.jpg', description: 'Sweet potatoes freshly harvested.', location: 'Kamonyi, Southern Province', views: 182, inquiries: 3 },
  { id: 'prd-004', name: 'Green cabbages', category: 'Vegetables', code: 'PRD-004', price: 500, unit: 'piece', quantity: 340, status: 'Active', updated: '14 Jun 2025', image: '/images/products/cabbages.jpg', description: 'Crisp green cabbages from our farm.', location: 'Musanze, Northern Province', views: 162, inquiries: 2 },
  { id: 'prd-003', name: 'Fresh beans', category: 'Grains & pulses', code: 'PRD-003', price: 1400, unit: 'kg', quantity: 310, status: 'Active', updated: '13 Jun 2025', image: '/images/products/beans.png', description: 'Clean and sorted fresh beans.', location: 'Huye, Southern Province', views: 139, inquiries: 2 },
  { id: 'prd-002', name: 'Roma tomatoes', category: 'Vegetables', code: 'PRD-002', price: 750, unit: 'kg', quantity: 210, status: 'Active', updated: '12 Jun 2025', image: '/images/products/tomatoes.jpg', description: 'Firm Roma tomatoes harvested this week.', location: 'Nyagatare, Eastern Province', views: 126, inquiries: 1 },
  { id: 'prd-001', name: 'Seasonal avocado seedlings', category: 'Fruits', code: 'PRD-001', price: null, unit: 'piece', quantity: 0, status: 'Draft', updated: '11 Jun 2025', image: '/images/products/avocados.jpg', description: 'Draft listing for seasonal avocado seedlings.', location: 'Rulindo, Northern Province', views: 0, inquiries: 0 },
]

const firstPageInquiries: FarmerInquiry[] = [
  { id: 'inq-2048', reference: 'INQ-2048', buyer: 'Kigali Fresh Market', location: 'Kigali, Nyarugenge', productId: 'prd-012', productName: 'Fresh tomatoes', quantity: 250, unit: 'kg', status: 'New', received: 'Today, 09:42', message: 'Hello Marie, we are interested in 250 kg of your fresh tomatoes. Could we arrange pickup this Friday morning? Please confirm availability and your best wholesale price.', response: 'Hi, thank you for your interest! The tomatoes are available. Friday pickup works well.' },
  { id: 'inq-2047', reference: 'INQ-2047', buyer: 'Green Basket Ltd', location: 'Kigali, Gasabo', productId: 'prd-011', productName: 'Hass avocados', quantity: 100, unit: 'kg', status: 'New', received: 'Today, 08:15', message: 'Good morning, we would like to order 100 kg of Hass avocados. Can you deliver this week?', response: '' },
  { id: 'inq-2046', reference: 'INQ-2046', buyer: 'Hotel des Mille Collines', location: 'Kigali, Nyarugenge', productId: 'prd-010', productName: 'Irish potatoes', quantity: 500, unit: 'kg', status: 'Replied', received: 'Yesterday, 16:28', message: 'We need 500 kg of potatoes for our kitchen. Please share your best price.', response: 'Thank you for reaching out. We can supply 500 kg at 500 RWF per kg.' },
  { id: 'inq-2045', reference: 'INQ-2045', buyer: 'Nyabugogo Traders', location: 'Kigali, Nyarugenge', productId: 'prd-009', productName: 'Red kidney beans', quantity: 50, unit: 'kg', status: 'New', received: 'Yesterday, 12:10', message: 'Are your red kidney beans available for collection this week?', response: '' },
  { id: 'inq-2044', reference: 'INQ-2044', buyer: 'Rwanda Foods Ltd', location: 'Kigali, Kicukiro', productId: 'prd-010', productName: 'Irish potatoes', quantity: 1000, unit: 'kg', status: 'Confirmed', received: '18 Jun, 14:50', message: 'We would like to confirm our order of 1,000 kg.', response: 'Your order is confirmed. We will prepare the potatoes for collection.' },
  { id: 'inq-2043', reference: 'INQ-2043', buyer: 'Kivu Eco Lodge', location: 'Rubavu, Western Province', productId: 'prd-012', productName: 'Fresh tomatoes', quantity: 80, unit: 'kg', status: 'Replied', received: '18 Jun, 10:34', message: 'Please let us know if 80 kg of tomatoes are available.', response: 'Yes, 80 kg are available. Let us know your preferred pickup time.' },
]

const extraInquiryStatuses: InquiryStatus[] = [
  'New', 'New', 'New', 'New', 'New',
  'Replied', 'Replied', 'Replied', 'Replied', 'Replied', 'Replied', 'Replied', 'Replied',
  'Confirmed', 'Confirmed', 'Confirmed', 'Confirmed', 'Confirmed',
]
const extraBuyers = ['Musanze Food Traders', 'Huye Fresh Foods', 'Nyabugogo Traders', 'Garden Bistro', 'Rwanda Foods Ltd', 'Kigali Market Co.']
const productRecords = initialFarmerProducts.slice(0, 4)
export const initialFarmerInquiries: FarmerInquiry[] = [
  ...firstPageInquiries,
  ...extraInquiryStatuses.map((status, index) => {
    const product = productRecords[index % productRecords.length]
    return {
      id: `inq-${2042 - index}`,
      reference: `INQ-${2042 - index}`,
      buyer: extraBuyers[index % extraBuyers.length],
      location: 'Kigali, Rwanda',
      productId: product.id,
      productName: product.name,
      quantity: [50, 100, 250, 500][index % 4],
      unit: product.unit,
      status,
      received: `${17 - (index % 12)} Jun, 14:20`,
      message: `We are interested in ${product.name.toLowerCase()}. Please confirm availability and your wholesale price.`,
      response: status === 'New' ? '' : `Thank you for reaching out. ${product.name} is available for your requested quantity.`,
    }
  }),
]

export const overviewViews = [
  { day: 'Mon', views: 240 }, { day: 'Tue', views: 310 }, { day: 'Wed', views: 280 },
  { day: 'Thu', views: 420 }, { day: 'Fri', views: 370 }, { day: 'Sat', views: 590 }, { day: 'Sun', views: 510 },
]

export const performanceData = [
  { week: 'Week 1', views: 420, inquiries: 310 }, { week: 'Week 2', views: 590, inquiries: 410 },
  { week: 'Week 3', views: 480, inquiries: 470 }, { week: 'Week 4', views: 820, inquiries: 690 },
]
