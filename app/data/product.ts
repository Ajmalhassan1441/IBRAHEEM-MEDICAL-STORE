// app/data/products.ts

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  tags: string[];
  image: string;
  description: string;
  inStock: boolean;
  deliveryDays: number;
}

// Categories with their medicines
const categories = [
  {
    name: 'Pain Relief',
    baseMedicines: ['Brufen', 'Panadol', 'Disprin', 'Ponstan', 'Voltaren', 'Aspirin', 'Nuberol', 'Dolcan', 'Flexon', 'Myolgin', 'Celebrex', 'Arcoxia', 'Mobic', 'Naprosyn', 'Diclofenac'],
    priceRange: { min: 80, max: 350 },
    tags: ['tablets', 'pain', 'fever']
  },
  {
    name: 'Vitamins',
    baseMedicines: ['Cevoit', 'Centrum', 'Neurobin', 'Ostramax', 'Zincovit', 'Vitamin C', 'Vitamin D', 'Vitamin E', 'Calcium', 'Iron Plus', 'Omega 3', 'Multivitamin', 'B-Complex', 'Folic Acid', 'Vitamin B12', 'Magnesium', 'Potassium', 'Selenium', 'CoQ10', 'Lysine'],
    priceRange: { min: 120, max: 550 },
    tags: ['vitamins', 'health', 'supplement']
  },
  {
    name: 'Allergy',
    baseMedicines: ['Zyrtec', 'Claritin', 'Allegra', 'Telfast', 'Aerius', 'Xyzal', 'Benadryl', 'Piriton', 'Atarax', 'Phenergan', 'Avil', 'Cetirizine', 'Loratadine', 'Fexofenadine', 'Desloratadine'],
    priceRange: { min: 100, max: 300 },
    tags: ['tablets', 'allergy', 'antihistamine']
  },
  {
    name: 'Antibiotic',
    baseMedicines: ['Augmentin', 'Amoxil', 'Cipro', 'Flagyl', 'Zithromax', 'Clindamycin', 'Doxycycline', 'Cefixime', 'Azithromycin', 'Levofloxacin', 'Moxifloxacin', 'Cephalexin', 'Clarithromycin', 'Erythromycin', 'Tetracycline'],
    priceRange: { min: 150, max: 600 },
    tags: ['tablets', 'antibiotic', 'infection']
  },
  {
    name: 'Cough & Cold',
    baseMedicines: ['Benylin', 'Strepsils', 'Corex', 'Tussin', 'Robitussin', 'Vicks', 'Halls', 'Cetirizine', 'Alexin', 'Broncol', 'Soltus', 'Codipar', 'Phensedyl', 'Mucinex', 'Delsym'],
    priceRange: { min: 60, max: 250 },
    tags: ['syrup', 'cough', 'cold', 'lozenges']
  },
  {
    name: 'Respiratory',
    baseMedicines: ['Ventolin', 'Otrivin', 'Seretide', 'Flixotide', 'Beclomethasone', 'Budesonide', 'Salbutamol', 'Salamol', 'Pulmicort', 'Symbicort', 'Foster', 'Atrovent', 'Combivent', 'Spiriva', 'Xopenex'],
    priceRange: { min: 200, max: 800 },
    tags: ['inhaler', 'spray', 'asthma', 'breathing']
  },
  {
    name: 'Diabetes',
    baseMedicines: ['Metformin', 'Glucophage', 'Diamicron', 'Januvia', 'Galvus', 'Amaryl', 'Glimepiride', 'Pioglitazone', 'Insulin', 'Lantus', 'Novorapid', 'Humalog', 'Victoza', 'Ozempic', 'Trulicity'],
    priceRange: { min: 100, max: 500 },
    tags: ['diabetes', 'sugar', 'tablets']
  },
  {
    name: 'Blood Pressure',
    baseMedicines: ['Co-Diovan', 'Envas', 'Norvasc', 'Zestril', 'Losartan', 'Amlodipine', 'Lisinopril', 'Metoprolol', 'Carvedilol', 'Ramipril', 'Enalapril', 'Captopril', 'Clonidine', 'Hydralazine', 'Minoxidil'],
    priceRange: { min: 120, max: 450 },
    tags: ['bp', 'hypertension', 'tablets']
  },
  {
    name: 'Cholesterol',
    baseMedicines: ['Atorvastatin', 'Rosuvastatin', 'Simvastatin', 'Crestor', 'Lipitor', 'Zocor', 'Ezetimibe', 'Pravastatin', 'Lovastatin', 'Fluvastatin', 'Pitavastatin', 'Fenofibrate', 'Gemfibrozil', 'Niacin', 'Cholestyramine'],
    priceRange: { min: 150, max: 600 },
    tags: ['cholesterol', 'lipids', 'statins']
  },
  {
    name: 'Stomach Care',
    baseMedicines: ['Omeprazole', 'Esomeprazole', 'Pantoprazole', 'Ranitidine', 'Pepto-Bismol', 'Gaviscon', 'Zantac', 'Nexium', 'Lansoprazole', 'Rabeprazole', 'Famotidine', 'Cimetidine', 'Sucralfate', 'Misoprostol', 'Domperidone'],
    priceRange: { min: 80, max: 350 },
    tags: ['acidity', 'ulcer', 'stomach', 'gas']
  },
  {
    name: 'Skin Care',
    baseMedicines: ['Betnovate', 'Hydrocortisone', 'Clobetasol', 'Mupirocin', 'Tretinoin', 'Benzoyl Peroxide', 'Clindamycin Gel', 'Erythromycin Gel', 'Adapalene', 'Azelaic Acid', 'Salicylic Acid', 'Kojic Acid', 'Hydroquinone', 'Tacrolimus', 'Pimecrolimus'],
    priceRange: { min: 100, max: 400 },
    tags: ['cream', 'ointment', 'skin', 'acne']
  },
  {
    name: 'Eye Care',
    baseMedicines: ['Ciplox', 'Moxifloxacin', 'Tobramycin', 'Prednisolone', 'Artificial Tears', 'Ketotifen', 'Olopatadine', 'Loteprednol', 'Fluorometholone', 'Dexamethasone', 'Nepafenac', 'Bromfenac', 'Cyclosporine', 'Latanoprost', 'Timolol'],
    priceRange: { min: 80, max: 300 },
    tags: ['drops', 'eye', 'infection']
  },
  {
    name: 'Baby Care',
    baseMedicines: ['Calpol Drops', 'Brufen Drops', 'Pedialyte', 'Gripe Water', 'Teething Gel', 'Vitamin D Drops', 'Zinc Drops', 'Infacare', 'Baby Cough Syrup', 'Colic Drops', 'Nasal Drops', 'Diaper Rash Cream', 'Baby Lotion', 'Baby Shampoo', 'Baby Soap'],
    priceRange: { min: 100, max: 350 },
    tags: ['baby', 'kids', 'drops', 'syrup']
  },
  {
    name: 'Herbal',
    baseMedicines: ['Hamdard Joshanda', 'Qarshi Sufi', 'Panax Ginseng', 'Ashwagandha', 'Tulsi Drops', 'Neem Capsules', 'Aloe Vera', 'Turmeric Capsules', 'Garlic Capsules', 'Green Tea Extract', 'Ginkgo Biloba', 'Echinacea', 'Milk Thistle', 'Saw Palmetto', 'Fenugreek'],
    priceRange: { min: 90, max: 400 },
    tags: ['herbal', 'natural', 'ayurvedic']
  },
  {
    name: 'Injection',
    baseMedicines: ['Ceftriaxone', 'Amikacin', 'Gentamicin', 'Insulin', 'Vitamin B12', 'Diclofenac', 'Pethidine', 'Morphine', 'Tramadol', 'Ketorolac', 'Heparin', 'Enoxaparin', 'Warfarin', 'Epinephrine', 'Atropine'],
    priceRange: { min: 80, max: 800 },
    tags: ['injection', 'vaccine', 'iv']
  },
  {
    name: 'First Aid',
    baseMedicines: ['Bandages', 'Antiseptic Cream', 'Burn Spray', 'Cotton Balls', 'Adhesive Tape', 'Gauze', 'Scissors', 'Tweezers', 'Thermometer', 'BP Monitor', 'Glucose Meter', 'Test Strips', 'Lancets', 'Mask', 'Hand Sanitizer'],
    priceRange: { min: 50, max: 300 },
    tags: ['first aid', 'medical', 'equipment']
  }
];

// Generate 1500+ products
export const products: Product[] = [];

let id = 1;

categories.forEach(category => {
  // Each category ka 80-100 products generate karo
  const variants = ['', 'Plus', 'Forte', 'Extra', 'Xtra', 'Advanced', 'Pro', 'Max', 'Ultra', 'SR', 'XR', 'ER', 'OD', 'CR', 'XL'];
  const strengths = ['100mg', '200mg', '250mg', '500mg', '600mg', '750mg', '1000mg', '5mg', '10mg', '20mg', '25mg', '50mg', '100mg', '150mg'];
  const packSizes = ['10 Tablets', '20 Tablets', '30 Tablets', '50 Tablets', '60 Tablets', '100 Tablets', '100ml Syrup', '200ml Syrup', '30ml Drops', '15g Cream', '30g Ointment'];
  
  const totalToGenerate = Math.floor(Math.random() * 70) + 60; // 60-130 products per category
  
  for (let i = 0; i < totalToGenerate && id <= 1500; i++) {
    const baseMedicine = category.baseMedicines[i % category.baseMedicines.length];
    const variant = variants[i % variants.length];
    const strength = strengths[i % strengths.length];
    const packSize = packSizes[i % packSizes.length];
    
    let name = '';
    if (variant && variant !== '') {
      name = `${baseMedicine} ${variant} ${strength} - ${packSize}`;
    } else {
      name = `${baseMedicine} ${strength} - ${packSize}`;
    }
    
    const price = category.priceRange.min + Math.random() * (category.priceRange.max - category.priceRange.min);
    const roundedPrice = Math.round(price / 10) * 10;
    
    const hasDiscount = Math.random() > 0.7;
    const originalPrice = hasDiscount ? roundedPrice + Math.round(Math.random() * 100) + 20 : undefined;
    
    const inStock = Math.random() > 0.1;
    
    products.push({
      id: String(id++),
      name: name.trim(),
      price: roundedPrice,
      originalPrice: originalPrice,
      category: category.name,
      tags: [...category.tags, packSize.toLowerCase(), strength.toLowerCase()],
      image: `/images/products/placeholder.jpg`,
      description: `${name} is used for ${category.name.toLowerCase()}. ${category.tags.join(', ')}. Available in ${packSize}. This medicine is trusted by doctors and patients.`,
      inStock: inStock,
      deliveryDays: Math.floor(Math.random() * 3) + 1,
    });
  }
});

// Agar 1500 nahi hue to aur add karo
if (products.length < 1500) {
  const remaining = 1500 - products.length;
  for (let i = 0; i < remaining; i++) {
    const cat = categories[i % categories.length];
    const randomMedicine = cat.baseMedicines[i % cat.baseMedicines.length];
    const randomStrength = `${Math.floor(Math.random() * 500) + 100}mg`;
    const randomPack = ['10 Tablets', '20 Tablets', '30 Tablets'][Math.floor(Math.random() * 3)];
    
    products.push({
      id: String(id++),
      name: `${randomMedicine} ${randomStrength} - ${randomPack}`,
      price: Math.floor(Math.random() * 500) + 100,
      category: cat.name,
      tags: [...cat.tags, 'generic'],
      image: `/images/products/placeholder.jpg`,
      description: `${randomMedicine} is a trusted medicine for ${cat.name.toLowerCase()}.`,
      inStock: true,
      deliveryDays: Math.floor(Math.random() * 3) + 1,
    });
  }
}

// Helper Functions
export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category);
};

export const getProductsBySearch = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery) ||
      product.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};

export const getProductsByPriceRange = (min: number, max: number): Product[] => {
  return products.filter((product) => product.price >= min && product.price <= max);
};

export const getFeaturedProducts = (limit: number = 12): Product[] => {
  return products.slice(0, limit);
};

console.log(`✅ Total Products Loaded: ${products.length}`);