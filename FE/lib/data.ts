export type SignGroup = {
  id: string
  name: string
  shape: string
  color: string
  description: string
  examples: string[]
}

export const signGroups: SignGroup[] = [
  {
    id: 'cam',
    name: 'Biển báo cấm',
    shape: 'Tròn, viền đỏ',
    color: 'text-destructive',
    description: 'Biểu thị các điều cấm mà người tham gia giao thông phải tuân theo.',
    examples: ['Cấm đi ngược chiều', 'Cấm dừng đỗ', 'Giới hạn tốc độ', 'Cấm rẽ trái'],
  },
  {
    id: 'nguy-hiem',
    name: 'Biển báo nguy hiểm',
    shape: 'Tam giác, viền đỏ',
    color: 'text-warning',
    description: 'Cảnh báo các tình huống nguy hiểm có thể xảy ra phía trước.',
    examples: ['Giao nhau với đường ưu tiên', 'Đường trơn', 'Trẻ em', 'Đường người đi bộ'],
  },
  {
    id: 'hieu-lenh',
    name: 'Biển hiệu lệnh',
    shape: 'Tròn, nền xanh',
    color: 'text-primary',
    description: 'Báo hiệu lệnh phải thi hành cho người tham gia giao thông.',
    examples: ['Hướng đi phải theo', 'Tốc độ tối thiểu', 'Đường dành cho ô tô'],
  },
  {
    id: 'chi-dan',
    name: 'Biển chỉ dẫn',
    shape: 'Vuông/chữ nhật, nền xanh',
    color: 'text-accent',
    description: 'Hướng dẫn, cung cấp thông tin cần thiết cho người đi đường.',
    examples: ['Bến xe buýt', 'Nơi đỗ xe', 'Bệnh viện', 'Đường một chiều'],
  },
]

export const technologies = [
  {
    name: 'YOLOv8',
    role: 'Object Detection',
    description: 'Mô hình phát hiện đối tượng một giai đoạn, tốc độ cao, độ chính xác vượt trội cho real-time.',
  },
  {
    name: 'Faster R-CNN',
    role: 'Two-stage Detector',
    description: 'Kiến trúc hai giai đoạn với Region Proposal Network, độ chính xác cao trên vật thể nhỏ.',
  },
  {
    name: 'FastAPI',
    role: 'REST API Backend',
    description: 'Framework Python hiệu năng cao, hỗ trợ async và tự sinh tài liệu Swagger.',
  },
  {
    name: 'OpenCV',
    role: 'Computer Vision',
    description: 'Thư viện xử lý ảnh: tiền xử lý, vẽ bounding box, biến đổi và augmentation.',
  },
  {
    name: 'Docker',
    role: 'Deployment',
    description: 'Đóng gói và triển khai mô hình nhất quán trên mọi môi trường.',
  },
  {
    name: 'Roboflow',
    role: 'Dataset Pipeline',
    description: 'Quản lý, gán nhãn và augmentation dữ liệu huấn luyện biển báo.',
  },
]

export type ModelMetric = {
  model: string
  params: string
  precision: number
  recall: number
  map50: number
  map5095: number
  fps: number
  highlight?: boolean
}

export const modelMetrics: ModelMetric[] = [
  {
    model: 'YOLOv8n',
    params: '3.2M',
    precision: 0.951,
    recall: 0.928,
    map50: 0.952,
    map5095: 0.781,
    fps: 119.05,
  },
  {
    model: 'YOLOv8s',
    params: '11.2M',
    precision: 0.967,
    recall: 0.944,
    map50: 0.968,
    map5095: 0.812,
    fps: 92.59,
  },
  {
    model: 'YOLOv8m',
    params: '25.9M',
    precision: 0.981,
    recall: 0.962,
    map50: 0.984,
    map5095: 0.839,
    fps: 66.67,
    highlight: true,
  },
  {
    model: 'Faster R-CNN',
    params: '41.5M',
    precision: 0.973,
    recall: 0.955,
    map50: 0.976,
    map5095: 0.824,
    fps: 12.4,
  },
]
