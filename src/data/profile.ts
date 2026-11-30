export interface Profile {
  name: string;
  title: string;
  slogan: string;
  profilePic: string;
  resume: string;
  github: string;
  bio: string;
  linkedin?: string;
  leetcode?: string;
  behance?: string;
  telegram?: string;
  huggingface?: string;
  email?: string;
  location?: string;
}

export const profile: Profile = {
  name: 'Md Aminul Islam Bhuiyan Amin',
  title: 'AI Engineer | LLM Systems & Applied Machine Learning',
  slogan: 'I build RAG agents, vision pipelines and APIs that actually run.',
  profilePic: 'https://avatars.githubusercontent.com/u/188814014?v=4',
  resume: '/resume.pdf',
  github: 'https://github.com/aminul01-g',
  bio: 'AI engineer building LLM systems, computer vision and production-style APIs; BUBT CSE student with public, documented projects.',
  linkedin: 'https://linkedin.com/in/aminulai',
  leetcode: 'https://leetcode.com/u/aminul01-lc/',
  behance: 'https://behance.net/aminul01g',
  telegram: 'https://t.me/aminul01g',
  huggingface: 'https://huggingface.co/aminul01-hg',
  email: 'aminulamin0001@gmail.com',
  location: 'Mirpur, Dhaka, Bangladesh',
};
