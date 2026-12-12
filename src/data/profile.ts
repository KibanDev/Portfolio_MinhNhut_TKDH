import type { Localized } from './types'

export const profile = {
  /** English uses the unaccented spelling (as on the CV). */
  name: { en: 'Do Minh Nhut', vi: 'Đỗ Minh Nhựt' } as Localized,
  nameUpper: { en: 'DO MINH NHUT', vi: 'ĐỖ MINH NHỰT' } as Localized,
  brand: 'KibanDev',
  role: {
    en: 'Python Developer & Computer Vision Enthusiast',
    vi: 'Python Developer & Computer Vision Enthusiast',
  } as Localized,
  tagline: {
    en: 'Building intelligent solutions for real-world problems.',
    vi: 'Xây dựng giải pháp thông minh cho các bài toán thực tế.',
  } as Localized,
  intro: {
    en: 'An Information Technology student who enjoys software development, artificial intelligence and computer vision — focused on building intelligent recognition systems and applying technology to practical problems.',
    vi: 'Sinh viên Công nghệ thông tin yêu thích phát triển phần mềm, trí tuệ nhân tạo và thị giác máy tính. Tập trung xây dựng các hệ thống nhận diện thông minh và ứng dụng công nghệ vào thực tế.',
  } as Localized,
  /** Hero badge — the target title from the CV. */
  headline: { en: 'AI Engineer Intern', vi: 'AI Engineer Intern' } as Localized,
  level: { en: 'Student / Fresher Developer', vi: 'Sinh viên / Fresher Developer' } as Localized,
  university: { en: 'Nam Can Tho University', vi: 'Đại học Nam Cần Thơ' } as Localized,
  major: { en: 'Information Technology', vi: 'Công nghệ thông tin' } as Localized,
  location: { en: 'Can Tho, Vietnam', vi: 'Cần Thơ, Việt Nam' } as Localized,
  email: 'mnhut.dark@gmail.com',
  phone: '0939718578',
  phoneIntl: '+84939718578',
  github: { username: 'KibanDev', url: 'https://github.com/KibanDev' },

  /** Replace the file in public/images/avatar/ to change the portrait. Set to undefined to show a placeholder. */
  avatar: '/images/avatar/avatar.jpg' as string | undefined,

  /**
   * CV: put your PDF at public/documents/ and set `available: true`.
   * While false, the "Download CV" buttons show a notice instead of a broken link.
   */
  cv: { url: '/documents/DoMinhNhut-CV.pdf', fileName: 'DoMinhNhut-KibanDev-CV.pdf', available: false },

  careerGoal: {
    en: 'Grow in Software Development, Python Backend, Artificial Intelligence and Computer Vision — applying technology to solve real-world problems.',
    vi: 'Phát triển theo hướng Software Development, Python Backend, Artificial Intelligence và Computer Vision, ứng dụng công nghệ vào giải quyết các bài toán thực tế.',
  } as Localized,
}

export const interests: Localized[] = [
  { en: 'Computer Vision', vi: 'Thị giác máy tính' },
  { en: 'Object Detection', vi: 'Phát hiện đối tượng' },
  { en: 'Deep Learning', vi: 'Học sâu' },
  { en: 'Python Backend', vi: 'Python Backend' },
  { en: 'Image Processing', vi: 'Xử lý ảnh' },
  { en: 'Software Development', vi: 'Phát triển phần mềm' },
]
