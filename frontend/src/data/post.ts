export interface Post{
  id: number;
  title: string;
  excerpt: string;
  date: string;
  likedCount: number;
}

export const posts: Post[] = [
  { id: 1, title: "Rust Variables", excerpt: "int bool string", date: "2026-10-11", likedCount:0 },
  { id: 2, title: "Rust Loops", excerpt: "loops", date: "2026-10-12", likedCount:0 },
  { id: 3, title: "Rust Conditions", excerpt: "if else if", date: "2026-10-13", likedCount:0 },
  { id: 4, title: "Rust Borrowing", excerpt: "Borrowing", date: "2026-10-14", likedCount:0 },
  {id: 5, title: "Rust Lifetimes", excerpt:"static life times", date: "2026-10-15", likedCount:0},
]
