import { createContext, useContext, useState } from 'react'

const defaultCategories = [
  {
    id: 'peces',
    label: 'Peces',
    icon: '🐠',
    enabled: true,
    description: 'Peces tropicales, de agua fría y especies exóticas.',
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=600&q=80',
  },
  {
    id: 'acuarios',
    label: 'Acuarios & Equipos',
    icon: '🪸',
    enabled: true,
    description: 'Acuarios, filtros, iluminación y todo el equipamiento.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80',
  },
  {
    id: 'aves',
    label: 'Aves',
    icon: '🦜',
    enabled: true,
    description: 'Canarios, periquitos, agapornies y ninfas.',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&q=80',
  },
  {
    id: 'reptiles',
    label: 'Reptiles',
    icon: '🦎',
    enabled: true,
    description: 'Geckos, dragones barbudos, serpientes y tortugas.',
    image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80',
  },
  {
    id: 'pequeñas-mascotas',
    label: 'Pequeñas Mascotas',
    icon: '🐹',
    enabled: true,
    description: 'Hámsters, conejos, cobayas y chinchillas.',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&q=80',
  },
]

const CategoryContext = createContext(null)

export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState(defaultCategories)

  const toggleCategory = (id) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, enabled: !c.enabled } : c))
  }

  const addCategory = (cat) => {
    const id = cat.label.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    setCategories(prev => [...prev, { ...cat, id, enabled: true }])
  }

  const removeCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id))
  }

  const updateCategory = (id, changes) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...changes } : c))
  }

  return (
    <CategoryContext.Provider value={{ categories, toggleCategory, addCategory, removeCategory, updateCategory }}>
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategories() {
  const ctx = useContext(CategoryContext)
  if (!ctx) throw new Error('useCategories must be used within CategoryProvider')
  return ctx
}
