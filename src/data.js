export const foodImages = {
  hero: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=2000&q=90',
  vegetables: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85',
  surplus: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=85',
  sharedMeal: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85',
  packing: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=1000&q=85',
  bread: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85',
  meal: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85',
  fruit: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=85',
  kitchen: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85',
  volunteers: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=85',
  produce: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85',
  buffet: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=85',
}

export const initialDonations = [
  { id: 1, name: 'Seasonal garden bowls', category: 'Prepared meals', quantity: '24 portions', servings: 24, donor: 'The Greenhouse Café', location: 'Indiranagar, 1.2 km', prep: '11:30 AM', deadline: 'Today, 4:00 PM', status: 'Available', image: foodImages.meal, description: 'Freshly prepared quinoa bowls with roasted seasonal vegetables. Packed individually.' },
  { id: 2, name: 'Fresh market produce box', category: 'Produce', quantity: '8 kg', servings: 18, donor: 'Harvest & Co.', location: 'Koramangala, 2.4 km', prep: '9:15 AM', deadline: 'Today, 6:00 PM', status: 'Available', image: foodImages.produce, description: 'A mix of ripe tomatoes, leafy greens, carrots and seasonal fruit from this morning.' },
  { id: 3, name: 'Artisan sourdough loaves', category: 'Bakery', quantity: '16 loaves', servings: 32, donor: 'Sunday Bakehouse', location: 'HSR Layout, 3.1 km', prep: '8:00 AM', deadline: 'Today, 5:30 PM', status: 'Available', image: foodImages.bread, description: 'Unsliced sourdough loaves baked this morning. Kept in food-safe paper packaging.' },
  { id: 4, name: 'Fruit & yogurt cups', category: 'Dairy & fruit', quantity: '30 cups', servings: 30, donor: 'The Daily Table', location: 'Jayanagar, 4.0 km', prep: '10:00 AM', deadline: 'Today, 3:00 PM', status: 'Requested', image: foodImages.fruit, description: 'Chilled cups with fresh fruit and plain yogurt. Keep refrigerated during transport.' },
]

export const weeklyData = [
  { day: 'Mon', donations: 18, demand: 22 },
  { day: 'Tue', donations: 27, demand: 25 },
  { day: 'Wed', donations: 21, demand: 29 },
  { day: 'Thu', donations: 34, demand: 31 },
  { day: 'Fri', donations: 29, demand: 35 },
  { day: 'Sat', donations: 42, demand: 38 },
  { day: 'Sun', donations: 36, demand: 33 },
]

export const categoryData = [
  { name: 'Prepared meals', value: 38, fill: '#176B45' },
  { name: 'Produce', value: 27, fill: '#50A978' },
  { name: 'Bakery', value: 19, fill: '#F4A340' },
  { name: 'Dairy & fruit', value: 16, fill: '#A8D7B5' },
]

export const activityData = [
  { title: 'Donation collected', detail: '24 garden bowls · Sunrise Shelter', time: '12 min ago', icon: 'check' },
  { title: 'New request received', detail: 'Fresh produce box · Hope Kitchen', time: '48 min ago', icon: 'inbox' },
  { title: 'Surplus prediction ready', detail: 'Dinner service · 18 servings at risk', time: '2 hours ago', icon: 'sparkles' },
]
