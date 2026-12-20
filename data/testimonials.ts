/**
 * LinkedIn recommendations received by Mohammad Najjar, verbatim English originals.
 * Rendered with lang="en" dir="ltr" on both locales (no translations). Attribution is first name,
 * last initial, relationship and year only: no companies, no titles, no links.
 * Paragraph breaks follow the line breaks shown on LinkedIn. "[Mohammad]" is as shown there.
 */
export type TestimonialRelation = 'classmate' | 'colleague' | 'teammate' | 'client'

export interface TestimonialSource {
  id: string
  name: string
  relation: TestimonialRelation
  year: number
  paragraphs: string[]
}

export const linkedinRecommendations: TestimonialSource[] = [
  {
    id: 'ghaly-j',
    name: 'Ghaly J.',
    relation: 'classmate',
    year: 2026,
    paragraphs: [
      'Mohammad is a hardworking and motivated person who always showed strong commitment, discipline, and a great passion for learning.',
      'Throughout our studies, he stood out with his problem-solving skills, teamwork, and ability to handle tasks efficiently under pressure. He is also very supportive and always willing to help others, which made working with him on assignments and projects a great experience.',
      'Mohammad has excellent technical skills and a strong mindset for growth and improvement. I truly believe he will be a valuable asset to any team, and I highly recommend him for any opportunity in software development and full-stack development.',
    ],
  },
  {
    id: 'mhamad-b',
    name: 'Mhamad B.',
    relation: 'colleague',
    year: 2023,
    paragraphs: [
      'I would like to recommend Mr. Najjar, who has proven himself to be a hard-working web developer and a team player. He is a kind and sincere individual who is able to work under pressure and is committed to his duties. Mr. Najjar is good at time management, has a divergent and abstract thinking style, and exhibits native intelligence combined with creative ideas. As a web developer, he demonstrates excellent problem-solving skills, possesses strong interpersonal skills, and proves to be an ideal coworker.',
    ],
  },
  {
    id: 'rain-c',
    name: 'Rain C.',
    relation: 'teammate',
    year: 2023,
    paragraphs: [
      'Mohammad is a full stack Laravel developer and team leader who has been my mentor for the past year. I can confidently say that he is one of the most knowledgeable and skilled developers I have ever worked with. he is always willing to share his knowledge with his team members. He has a unique ability to explain complex concepts in a simple and understandable way.',
      'He is also an excellent mentor who provides constructive feedback and guidance to his team members, helping them to grow both professionally and personally.',
      'Overall, I highly recommend Mohammad as a mentor, full stack Laravel developer, and team leader. His expertise, professionalism, and dedication to his work make him an invaluable asset to any team.',
    ],
  },
  {
    id: 'bill-w',
    name: 'Bill W.',
    relation: 'client',
    year: 2023,
    paragraphs: [
      'During our project, Mohammad demonstrated excellent communication skills and was always willing to go the extra mile to ensure that the project was completed on time. His ability to work collaboratively with other team members was a key factor in the success of the project.',
      'I highly recommend Mohammad Najjar for any Full Stack Developer position. His skills, expertise, and work ethic make him an invaluable asset to any team.',
    ],
  },
  {
    id: 'abdulmalik-k',
    name: 'AbdulMalik K.',
    relation: 'client',
    year: 2023,
    paragraphs: [
      "Not only did [Mohammad] deliver the project on time and within budget, but the website they created has already had a significant impact on our business. Traffic to our site has increased significantly, and we have received numerous positive comments from customers about the site's ease of use and professional design.",
    ],
  },
  {
    id: 'ahmed-f',
    name: 'Ahmed F.',
    relation: 'teammate',
    year: 2022,
    paragraphs: [
      'Mohammad Najjar is a superior person, super polite, and knowledgeable, he finished his duties on a project and deliver on time, and he was always motivated to apply his best effort',
      'I recommend him and wish him a great success',
      'Keep on Mohammad',
    ],
  },
]
