export type ReviewId = 'lika' | 'tebro' | 'maia'

interface Review {
  id: ReviewId
  author: string
  /** Exactly as written on Google. The translations are in the dictionaries. */
  text: string
}

export const reviews: Array<Review> = [
  { id: 'tebro', author: 'Tebro bendianishvili', text: 'იდეალური გარემო და შესანიშნავი მომსახურება✨ ძალიან კმაყოფილი ვარ❤️🎀 …' },
  { id: 'lika', author: 'Lika Arakishvili', text: 'საუკეთესო მომსახურეობა საუკეთესო გარემო best choice everything❤️' },
  { id: 'maia', author: 'Maia Baramidze', text: 'ხარისხი და სანდოობა ❤️👌ეს MB -ია' }
]
