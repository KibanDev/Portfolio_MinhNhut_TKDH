import type { IconKey, Localized } from './types'

/** Source: owner's CV. No GPA / graduation year is shown until confirmed. */
export const education: {
  school: Localized
  major: Localized
  focus: Localized
  period?: Localized
  coursework?: Localized[]
  notes: Localized[]
}[] = [
  {
    school: { en: 'Nam Can Tho University', vi: 'Đại học Nam Cần Thơ' },
    major: { en: 'Information Technology', vi: 'Công nghệ thông tin' },
    focus: {
      en: 'Focus: Software Development & Artificial Intelligence',
      vi: 'Định hướng: Phát triển phần mềm & Trí tuệ nhân tạo',
    },
    period: { en: '09/2023 — Present', vi: '09/2023 — Hiện tại' },
    coursework: [
      { en: 'Data Structures and Algorithms', vi: 'Cấu trúc dữ liệu và giải thuật' },
      { en: 'Object-Oriented Programming', vi: 'Lập trình hướng đối tượng' },
      { en: 'Database Systems', vi: 'Hệ cơ sở dữ liệu' },
      { en: 'Digital Image Processing', vi: 'Xử lý ảnh số' },
      { en: 'Artificial Intelligence', vi: 'Trí tuệ nhân tạo' },
      { en: 'Software Engineering', vi: 'Công nghệ phần mềm' },
    ],
    notes: [
      {
        en: 'Building foundations in programming, databases and software engineering.',
        vi: 'Xây dựng nền tảng về lập trình, cơ sở dữ liệu và kỹ thuật phần mềm.',
      },
      {
        en: 'Researching deep learning models for computer vision applications.',
        vi: 'Nghiên cứu các mô hình học sâu cho ứng dụng thị giác máy tính.',
      },
    ],
  },
]

/** Learning path, in order. Intentionally undated. */
export const journey: { icon: IconKey; title: Localized; detail: Localized; tags: string[] }[] = [
  {
    icon: 'code',
    title: { en: 'Programming Fundamentals', vi: 'Nền tảng lập trình' },
    detail: {
      en: 'Algorithms, data structures and problem solving as the base for everything else.',
      vi: 'Thuật toán, cấu trúc dữ liệu và tư duy giải quyết vấn đề làm nền tảng.',
    },
    tags: ['Python', 'C#', 'Java'],
  },
  {
    icon: 'layers',
    title: { en: 'Object-Oriented Programming', vi: 'Lập trình hướng đối tượng' },
    detail: {
      en: 'Designing maintainable programs with classes, encapsulation, inheritance and polymorphism.',
      vi: 'Thiết kế chương trình dễ bảo trì với lớp, đóng gói, kế thừa và đa hình.',
    },
    tags: ['Java', 'C#'],
  },
  {
    icon: 'database',
    title: { en: 'Database Management', vi: 'Quản trị cơ sở dữ liệu' },
    detail: {
      en: 'Relational modelling and SQL for storing and querying application data.',
      vi: 'Mô hình hoá quan hệ và SQL để lưu trữ, truy vấn dữ liệu ứng dụng.',
    },
    tags: ['SQL Server', 'SQLite'],
  },
  {
    icon: 'server',
    title: { en: 'Application Development', vi: 'Phát triển ứng dụng' },
    detail: {
      en: 'Desktop and web applications that connect a user interface to real data.',
      vi: 'Ứng dụng desktop và web kết nối giao diện người dùng với dữ liệu thực.',
    },
    tags: ['Java Swing', 'ASP.NET MVC', 'Tkinter', 'Flask'],
  },
  {
    icon: 'eye',
    title: { en: 'Computer Vision', vi: 'Thị giác máy tính' },
    detail: {
      en: 'Image processing and analysing frames from images, video and cameras.',
      vi: 'Xử lý ảnh và phân tích khung hình từ ảnh, video và camera.',
    },
    tags: ['OpenCV', 'Image Processing', 'EasyOCR'],
  },
  {
    icon: 'brain',
    title: { en: 'Artificial Intelligence', vi: 'Trí tuệ nhân tạo' },
    detail: {
      en: 'Machine learning concepts and applying trained models to practical problems.',
      vi: 'Các khái niệm học máy và ứng dụng mô hình đã huấn luyện vào bài toán thực tế.',
    },
    tags: ['PyTorch', 'Google Colab'],
  },
  {
    icon: 'scan',
    title: { en: 'Deep Learning Research', vi: 'Nghiên cứu Deep Learning' },
    detail: {
      en: 'Training, evaluating and comparing object detection models across multiple datasets.',
      vi: 'Huấn luyện, đánh giá và so sánh các mô hình phát hiện đối tượng trên nhiều bộ dữ liệu.',
    },
    tags: ['YOLO11', 'RT-DETR', 'Faster R-CNN', 'Model Evaluation'],
  },
]
