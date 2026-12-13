export const COURSES = [
  {
    id: 'anh-van-dau-vao-2026',
    title: 'Anh văn đầu vào 2026',
    description:
      'Ôn luyện và làm bài test trắc nghiệm Anh văn (cấu trúc, tìm lỗi, đọc hiểu).',
    available: true,
    questionCount: 185,
  },
  {
    id: 'first-aid',
    title: 'First Aid Quiz',
    description:
      'Trắc nghiệm sơ cứu cabin crew .',
    available: true,
    questionCount: 282,
  },
]

export function getCourseById(id) {
  return COURSES.find((c) => c.id === id)
}
