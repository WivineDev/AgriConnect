import type { ProductCategory } from '../types/category.types'

export const initialCategories: ProductCategory[] = [
  { id:'cat-vegetables', name:'Vegetables', slug:'vegetables', description:'Fresh vegetables from local farms.', productSummary:'Tomatoes, carrots, cabbage', productCount:2684, active:true, createdAt:'12 May 2025' },
  { id:'cat-fruits', name:'Fruits', slug:'fruits', description:'Seasonal fruits grown across Rwanda.', productSummary:'Avocados, bananas, passion fruit', productCount:1942, active:true, createdAt:'12 May 2025' },
  { id:'cat-grains', name:'Grains & cereals', slug:'grains-cereals', description:'Cereals and grains for households and businesses.', productSummary:'Maize, rice, wheat', productCount:1286, active:true, createdAt:'12 May 2025' },
  { id:'cat-legumes', name:'Legumes & beans', slug:'legumes-beans', description:'Beans, peas, and other pulses.', productSummary:'Red beans, peas, soybeans', productCount:984, active:true, createdAt:'12 May 2025' },
  { id:'cat-roots', name:'Roots & tubers', slug:'roots-tubers', description:'Root vegetables and tuber crops.', productSummary:'Potatoes, cassava, sweet potato', productCount:742, active:true, createdAt:'12 May 2025' },
  { id:'cat-dairy', name:'Dairy & livestock', slug:'dairy-livestock', description:'Dairy, eggs, and locally raised livestock.', productSummary:'Milk, eggs, poultry', productCount:428, active:true, createdAt:'12 May 2025' },
  { id:'cat-coffee', name:'Coffee & tea', slug:'coffee-tea', description:'Rwandan coffee, tea, and specialty crops.', productSummary:'Green coffee, specialty tea', productCount:178, active:true, createdAt:'12 May 2025' },
  { id:'cat-seeds', name:'Seeds & inputs', slug:'seeds-inputs', description:'Seeds and supplies for growing.', productSummary:'Seeds, seedlings, compost', productCount:52, active:true, createdAt:'12 May 2025' },
]
