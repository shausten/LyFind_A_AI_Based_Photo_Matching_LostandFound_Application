// Item types
export interface Item {
  id: string
  title: string
  description: string
  type: 'lost' | 'found'
  category: string
  location: string
  date: string
  image?: string
  userId: string
  userName: string
  userEmail: string
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  studentId?: string
  phone?: string
}

// Auth store
export const authStore = {
  getCurrentUser: (): User | null => {
    if (typeof window === 'undefined') return null
    const user = localStorage.getItem('lyfind_user')
    return user ? JSON.parse(user) : null
  },

  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem('lyfind_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('lyfind_user')
    }
  },

  isLoggedIn: (): boolean => {
    if (typeof window === 'undefined') return false
    return !!localStorage.getItem('lyfind_user')
  },

  logout: () => {
    localStorage.removeItem('lyfind_user')
  },
}

// Items store
export const itemsStore = {
  getAllItems: (): Item[] => {
    if (typeof window === 'undefined') return []
    const items = localStorage.getItem('lyfind_items')
    return items ? JSON.parse(items) : []
  },

  addItem: (item: Item) => {
    const items = itemsStore.getAllItems()
    items.push(item)
    localStorage.setItem('lyfind_items', JSON.stringify(items))
  },

  getItemById: (id: string): Item | null => {
    const items = itemsStore.getAllItems()
    return items.find((item) => item.id === id) || null
  },

  searchItems: (
    query: string,
    type?: 'lost' | 'found',
    category?: string
  ): Item[] => {
    let items = itemsStore.getAllItems()

    if (type) {
      items = items.filter((item) => item.type === type)
    }

    if (category) {
      items = items.filter((item) => item.category === category)
    }

    if (query) {
      const q = query.toLowerCase()
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q)
      )
    }

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  },

  getUserItems: (userId: string): Item[] => {
    const items = itemsStore.getAllItems()
    return items.filter((item) => item.userId === userId)
  },
}

// Initialize with sample data if empty
export const initializeSampleData = () => {
  if (typeof window === 'undefined') return
  if (!localStorage.getItem('lyfind_items')) {
    const sampleItems: Item[] = [
      {
        id: '1',
        title: 'Blue Backpack',
        description: 'Navy blue backpack with laptop compartment',
        type: 'lost',
        category: 'Bags',
        location: 'Library',
        date: '2024-02-03',
        userId: 'sample1',
        userName: 'John Doe',
        userEmail: 'john@lyceum.edu',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '2',
        title: 'Apple AirPods',
        description: 'White AirPods Pro, case included',
        type: 'found',
        category: 'Electronics',
        location: 'Cafeteria',
        date: '2024-02-04',
        userId: 'sample2',
        userName: 'Jane Smith',
        userEmail: 'jane@lyceum.edu',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: '3',
        title: 'Student ID Card',
        description: 'Purple and gold student ID card, name: Maria Cruz',
        type: 'found',
        category: 'Documents',
        location: 'Sports Complex',
        date: '2024-02-05',
        userId: 'sample3',
        userName: 'Alex Johnson',
        userEmail: 'alex@lyceum.edu',
        createdAt: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ]
    localStorage.setItem('lyfind_items', JSON.stringify(sampleItems))
  }
}
