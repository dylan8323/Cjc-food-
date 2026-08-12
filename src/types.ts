export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'collected' | 'cancelled';

export type PaymentMethod = 'wallet' | 'paynow' | 'cash';

export type CategoryType = 'All' | 'Chicken Rice' | 'Western' | 'Asian Noodles' | 'Malay & Nasi' | 'Japanese & Korean' | 'Drinks & Snacks';

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  required: boolean;
  maxSelection?: number;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  stallId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: CategoryType;
  calories?: number;
  tags: string[]; // e.g., 'Healthier Choice', 'Halal', 'Spicy', 'Popular'
  customizationGroups?: CustomizationGroup[];
}

export interface Stall {
  id: string;
  name: string;
  stallNumber: string;
  category: CategoryType;
  description: string;
  iconName: string;
  image: string;
  rating: number;
  isHalal: boolean;
  isVegetarianFriendly: boolean;
  basePrepTimeMins: number; // e.g. 5 mins
  currentQueueCount: number;
  isOpen: boolean;
  surgeDelayMins: number;
  bannerColor: string;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  selectedOptions: { groupTitle: string; optionName: string; price: number }[];
  specialInstructions?: string;
  quantity: number;
  totalPrice: number;
}

export interface PickupTimeSlot {
  id: string;
  timeRange: string; // e.g. "12:30 PM - 12:40 PM"
  slotTimeLabel: string; // e.g. "12:35 PM"
  maxCapacity: number;
  bookedCount: number;
  recessSession: 'Recess 1 (12:30 PM)' | 'Recess 2 (1:00 PM)';
}

export interface Order {
  id: string; // e.g. "QB-1082"
  orderNumber: number; // e.g. 1082
  studentName: string;
  studentClass: string;
  stallId: string;
  stallName: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending';
  pickupSlot: PickupTimeSlot;
  status: OrderStatus;
  createdAt: string; // ISO string
  updatedAt: string;
  estimatedReadyTime: string; // e.g. "12:38 PM"
  queuePosition: number;
  qrCodeValue: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  studentClass: string;
  walletBalance: number;
  favoriteStallIds: string[];
}

export type ViewMode = 'student' | 'vendor' | 'analytics';
