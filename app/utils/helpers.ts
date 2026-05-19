// app/utils/helpers.ts

// ============ PRICE FORMATTING ============

/**
 * Format price in PKR currency
 * @param price - Number to format
 * @returns Formatted price string
 */
export const formatPrice = (price: number): string => {
  return `PKR ${price.toLocaleString()}`;
};

/**
 * Calculate discount percentage
 * @param originalPrice - Original price
 * @param salePrice - Sale price
 * @returns Discount percentage
 */
export const calculateDiscount = (originalPrice: number, salePrice: number): number => {
  if (originalPrice <= 0) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

/**
 * Calculate savings amount
 * @param originalPrice - Original price
 * @param salePrice - Sale price
 * @returns Savings amount
 */
export const calculateSavings = (originalPrice: number, salePrice: number): number => {
  return originalPrice - salePrice;
};

// ============ DATE FORMATTING ============

/**
 * Format date to readable string
 * @param date - Date object or string
 * @returns Formatted date string
 */
export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Format date with time
 * @param date - Date object or string
 * @returns Formatted date and time string
 */
export const formatDateTime = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Get estimated delivery date
 * @param days - Number of days for delivery
 * @returns Estimated delivery date string
 */
export const getEstimatedDelivery = (days: number = 3): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDate(date);
};

/**
 * Check if date is today
 * @param date - Date to check
 * @returns boolean
 */
export const isToday = (date: Date | string): boolean => {
  const d = new Date(date);
  const today = new Date();
  return d.toDateString() === today.toDateString();
};

// ============ STRING MANIPULATION ============

/**
 * Capitalize first letter of each word
 * @param str - String to capitalize
 * @returns Capitalized string
 */
export const capitalizeWords = (str: string): string => {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

/**
 * Truncate text with ellipsis
 * @param str - String to truncate
 * @param length - Maximum length
 * @returns Truncated string
 */
export const truncateText = (str: string, length: number = 50): string => {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
};

/**
 * Generate slug from string
 * @param str - String to convert to slug
 * @returns Slug string
 */
export const generateSlug = (str: string): string => {
  return str
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, '-');
};

/**
 * Generate random order ID
 * @returns Random order ID
 */
export const generateOrderId = (): string => {
  const prefix = 'ORD';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
};

// ============ VALIDATION ============

/**
 * Validate email address
 * @param email - Email to validate
 * @returns boolean
 */
export const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Validate phone number (Pakistan format)
 * @param phone - Phone number to validate
 * @returns boolean
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const regex = /^(\+92|0)[0-9]{10}$/;
  return regex.test(phone.replace(/\s/g, ''));
};

/**
 * Validate CNIC (Pakistan)
 * @param cnic - CNIC to validate
 * @returns boolean
 */
export const isValidCNIC = (cnic: string): boolean => {
  const regex = /^[0-9]{5}-[0-9]{7}-[0-9]$/;
  return regex.test(cnic);
};

// ============ CART & ORDER HELPERS ============

/**
 * Calculate subtotal from cart items
 * @param items - Array of cart items
 * @returns Subtotal amount
 */
export const calculateSubtotal = (items: Array<{ price: number; quantity: number }>): number => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

/**
 * Calculate shipping fee based on subtotal
 * @param subtotal - Order subtotal
 * @param freeThreshold - Free shipping threshold (default: 2000)
 * @param shippingFee - Standard shipping fee (default: 150)
 * @returns Shipping fee
 */
export const calculateShipping = (subtotal: number, freeThreshold: number = 2000, shippingFee: number = 150): number => {
  return subtotal >= freeThreshold ? 0 : shippingFee;
};

/**
 * Apply promo code discount
 * @param subtotal - Order subtotal
 * @param code - Promo code
 * @returns Discount amount
 */
export const applyPromoCode = (subtotal: number, code: string): number => {
  const promos: Record<string, number> = {
    'SAVE10': 0.10,
    'SAVE20': 0.20,
    'SAVE50': 0.50,
    'WELCOME15': 0.15,
    'HEALTH20': 0.20,
    'FREESHIP': 0
  };
  
  const discount = promos[code.toUpperCase()];
  return discount ? subtotal * discount : 0;
};

// ============ LOCAL STORAGE HELPERS ============

/**
 * Save data to localStorage
 * @param key - Storage key
 * @param value - Value to store
 */
export const saveToLocalStorage = <T>(key: string, value: T): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

/**
 * Get data from localStorage
 * @param key - Storage key
 * @returns Parsed data or null
 */
export const getFromLocalStorage = <T>(key: string): T | null => {
  if (typeof window !== 'undefined') {
    const item = localStorage.getItem(key);
    if (item) {
      try {
        return JSON.parse(item);
      } catch {
        return null;
      }
    }
  }
  return null;
};

/**
 * Remove item from localStorage
 * @param key - Storage key
 */
export const removeFromLocalStorage = (key: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(key);
  }
};

// ============ PRODUCT HELPERS ============

/**
 * Filter products by price range
 * @param products - Array of products
 * @param min - Minimum price
 * @param max - Maximum price
 * @returns Filtered products
 */
export const filterByPriceRange = <T extends { price: number }>(
  products: T[],
  min: number,
  max: number
): T[] => {
  return products.filter(product => product.price >= min && product.price <= max);
};

/**
 * Sort products by different criteria
 * @param products - Array of products
 * @param sortBy - Sort criteria
 * @returns Sorted products
 */
export const sortProducts = <T extends { price: number; name: string; originalPrice?: number }>(
  products: T[],
  sortBy: 'price-low' | 'price-high' | 'name' | 'discount' | 'popularity'
): T[] => {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'discount':
      return sorted.sort((a, b) => {
        const discountA = a.originalPrice ? a.originalPrice - a.price : 0;
        const discountB = b.originalPrice ? b.originalPrice - b.price : 0;
        return discountB - discountA;
      });
    default:
      return sorted;
  }
};

/**
 * Search products by query
 * @param products - Array of products
 * @param query - Search query
 * @returns Filtered products
 */
export const searchProducts = <T extends { name: string; category: string; tags?: string[] }>(
  products: T[],
  query: string
): T[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowerQuery) ||
    product.category.toLowerCase().includes(lowerQuery) ||
    (product.tags && product.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
  );
};

// ============ DEBOUNCE & THROTTLE ============

/**
 * Debounce function to limit function calls
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function to limit function calls
 * @param func - Function to throttle
 * @param limit - Limit time in milliseconds
 * @returns Throttled function
 */
export const throttle = <T extends (...args: unknown[]) => void>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// ============ RANDOM GENERATORS ============

/**
 * Generate random number between min and max
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Random number
 */
export const randomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Generate random color
 * @returns Random hex color
 */
export const randomColor = (): string => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16);
};

// ============ BROWSER HELPERS ============

/**
 * Scroll to top of page smoothly
 */
export const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/**
 * Copy text to clipboard
 * @param text - Text to copy
 * @returns Promise boolean
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

// ============ EXPORT ALL ============
export default {
  formatPrice,
  calculateDiscount,
  calculateSavings,
  formatDate,
  formatDateTime,
  getEstimatedDelivery,
  isToday,
  capitalizeWords,
  truncateText,
  generateSlug,
  generateOrderId,
  isValidEmail,
  isValidPhoneNumber,
  isValidCNIC,
  calculateSubtotal,
  calculateShipping,
  applyPromoCode,
  saveToLocalStorage,
  getFromLocalStorage,
  removeFromLocalStorage,
  filterByPriceRange,
  sortProducts,
  searchProducts,
  debounce,
  throttle,
  randomNumber,
  randomColor,
  scrollToTop,
  copyToClipboard
};