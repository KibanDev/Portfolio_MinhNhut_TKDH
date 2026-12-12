import type { IconKey, Localized } from './types'

export interface SkillGroup {
  id: string
  icon: IconKey
  title: Localized
  items: string[]
}

/** Source: owner brief + CV. Only list skills that are confirmed or evidenced by real projects. No percentage bars by design. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    icon: 'code',
    title: { en: 'Programming Languages', vi: 'Ngôn ngữ lập trình' },
    items: ['Python', 'Java', 'C#', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ai-cv',
    icon: 'brain',
    title: { en: 'AI & Computer Vision', vi: 'AI & Thị giác máy tính' },
    items: [
      'PyTorch',
      'Ultralytics YOLO',
      'OpenCV',
      'NumPy',
      'EasyOCR',
      'Roboflow',
      'CUDA',
      'Object Detection',
      'Image Processing',
      'Deep Learning',
      'Model Training',
      'Model Evaluation',
    ],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { en: 'Backend & Application Development', vi: 'Backend & Phát triển ứng dụng' },
    items: ['Python Backend', 'Flask', 'REST API', 'Java Swing', 'ASP.NET MVC', 'Tkinter', 'CustomTkinter'],
  },
  {
    id: 'database',
    icon: 'database',
    title: { en: 'Database', vi: 'Cơ sở dữ liệu' },
    items: ['SQL Server', 'MySQL', 'SQLite'],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: { en: 'Developer Tools', vi: 'Công cụ phát triển' },
    items: ['Git', 'GitHub', 'VS Code', 'PyCharm', 'Visual Studio', 'Google Colab', 'Jupyter Notebook'],
  },
]
