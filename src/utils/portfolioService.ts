import { projects as staticProjects } from '@/data/projects'

export interface Project {
  id?: string
  slug?: string
  title: string
  description: string
  category: string
  area?: string
  price?: string
  image_url?: string
  img?: string
  location?: string
  tag?: string
  year?: string
  duration?: string
  highlights?: string[]
  gallery?: string[]
  bedroom?: string
  bathroom?: string
  created_at?: string
}

export const portfolioService = {
  async getAll(): Promise<Project[]> {
    return staticProjects.map(p => ({
      ...p,
      image_url: p.img || '/placeholder.svg'
    })) as Project[]
  },

  async create(project: Project): Promise<Project> {
    return project
  },

  async update(id: string, project: Partial<Project>): Promise<Project> {
    return { id, ...project } as Project
  },

  async delete(id: string): Promise<void> {
    return
  },

  async uploadImage(file: File): Promise<string> {
    return URL.createObjectURL(file)
  }
}

export interface Category {
  id: string
  name: string
  position: number
  created_at?: string
}

export const categoryService = {
  async getAll(): Promise<Category[]> {
    const uniqueCats = Array.from(
      new Set(staticProjects.map((p) => p.category || p.tag).filter(Boolean))
    ) as string[]

    return uniqueCats.map((name, index) => ({
      id: String(index + 1),
      name,
      position: index + 1
    }))
  },

  async create(name: string, position: number = 0): Promise<Category> {
    return { id: String(Date.now()), name, position }
  },

  async update(id: string, name: string): Promise<Category> {
    return { id, name, position: 1 }
  },

  async updatePosition(id: string, position: number): Promise<void> {
    return
  },

  async delete(id: string): Promise<void> {
    return
  }
}

export interface Contact {
  id?: string
  name: string
  phone: string
  email: string
  type: string
  budget: string
  details: string
  created_at?: string
}

export const contactService = {
  async getAll(): Promise<Contact[]> {
    return []
  },

  async create(contact: Contact): Promise<Contact> {
    return { id: String(Date.now()), ...contact }
  },

  async delete(id: string): Promise<void> {
    return
  }
}
