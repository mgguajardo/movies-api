export interface Movie {
  id: string
  title: string
  year: number
  director: string
  duration: number
  poster?: string
  rate: number
  user_id: number
  create_at: Date
}

export interface CreateMovieData {
  title: string
  year: number
  director: string
  duration: number
  poster?: string
  rate: number
}

export interface Genre {
  id: number
  name: string
}
