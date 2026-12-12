import type { Project } from './types'

/**
 * Project content — source: owner's CV (confirmed 2026-12-12).
 * Rules:
 * - Never add training numbers, accuracy or results that are not verified. `details.results` holds confirmed numbers only,
 *   quoted exactly as in the CV, with context only when the CV states it.
 * - Add `repoUrl` / `demoVideoUrl` only when the link actually exists.
 * - Add screenshots to public/images/projects/<slug>/ and set `src` (and `cover`).
 */
export const projects: Project[] = [
  {
    slug: 'fire-detection',
    index: '01',
    status: 'verified',
    accent: 'fire',
    period: { en: '07/2026 — Present', vi: '07/2026 — Hiện tại' },
    role: { en: 'AI Developer · Personal Project', vi: 'AI Developer · Dự án cá nhân' },
    title: { en: 'Fire Detection and Early Warning System', vi: 'Hệ thống nhận diện và cảnh báo cháy sớm' },
    subtitle: { en: 'Deep Learning · Computer Vision', vi: 'Deep Learning · Computer Vision' },
    summary: {
      en: 'A real-time fire and smoke detection system using Deep Learning and Computer Vision, with RTSP IP camera integration and a web-based monitoring dashboard that raises automated fire warnings.',
      vi: 'Hệ thống phát hiện lửa và khói thời gian thực ứng dụng Deep Learning và Computer Vision, tích hợp camera IP qua RTSP cùng bảng điều khiển giám sát trên web tự động cảnh báo cháy.',
    },
    stack: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'Roboflow', 'CUDA', 'RTSP'],
    highlights: [
      {
        en: 'Compared five object detection models: YOLO11n, Faster R-CNN, SSD300, RT-DETR and EfficientDet',
        vi: 'So sánh 5 mô hình phát hiện đối tượng: YOLO11n, Faster R-CNN, SSD300, RT-DETR và EfficientDet',
      },
      {
        en: 'Prepared and processed three independent datasets using Roboflow',
        vi: 'Chuẩn bị và xử lý 3 bộ dữ liệu độc lập bằng Roboflow',
      },
      {
        en: 'Achieved 92.44% mAP@50 and 78.32% mAP@50:95 using YOLO11n on Dataset 1',
        vi: 'Đạt 92.44% mAP@50 và 78.32% mAP@50:95 với YOLO11n trên Dataset 1',
      },
      {
        en: 'Integrated RTSP IP cameras into a web dashboard with automated fire warnings',
        vi: 'Tích hợp camera IP RTSP vào dashboard web với cảnh báo cháy tự động',
      },
    ],
    features: [
      { en: 'Real-time fire detection', vi: 'Phát hiện lửa thời gian thực' },
      { en: 'Smoke detection', vi: 'Phát hiện khói' },
      { en: 'RTSP IP camera integration', vi: 'Tích hợp camera IP qua RTSP' },
      { en: 'Web-based monitoring dashboard', vi: 'Bảng điều khiển giám sát trên web' },
      { en: 'Automated fire warnings', vi: 'Cảnh báo cháy tự động' },
      { en: 'Five-model comparison', vi: 'So sánh 5 mô hình' },
    ],
    details: {
      problem: {
        en: 'Fires spread fast, and the first minutes decide how much damage they cause. Conventional smoke and heat sensors react only when smoke or heat reaches them, which is slow in large or open spaces. Cameras already cover many of these spaces — the question is whether a vision model can recognise fire and smoke in their footage early and reliably enough to raise a warning.',
        vi: 'Đám cháy lan rất nhanh và những phút đầu tiên quyết định mức độ thiệt hại. Cảm biến khói, nhiệt truyền thống chỉ phản ứng khi khói hoặc nhiệt chạm tới cảm biến, vốn chậm ở không gian lớn hoặc ngoài trời. Camera đã có mặt ở nhiều khu vực như vậy — câu hỏi đặt ra là liệu mô hình thị giác máy tính có thể nhận diện lửa và khói trong hình ảnh đủ sớm và đủ tin cậy để phát cảnh báo hay không.',
      },
      objectives: [
        {
          en: 'Detect fire and smoke in real time from camera streams.',
          vi: 'Phát hiện lửa và khói theo thời gian thực từ luồng camera.',
        },
        {
          en: 'Compare five object detection models on three independent datasets.',
          vi: 'So sánh 5 mô hình phát hiện đối tượng trên 3 bộ dữ liệu độc lập.',
        },
        {
          en: 'Evaluate each model with Precision, Recall, F1-score, mAP and inference latency.',
          vi: 'Đánh giá từng mô hình bằng Precision, Recall, F1-score, mAP và độ trễ suy luận.',
        },
        {
          en: 'Connect RTSP IP cameras to a web dashboard that issues automated fire warnings.',
          vi: 'Kết nối camera IP RTSP với dashboard web phát cảnh báo cháy tự động.',
        },
      ],
      architecture: [
        {
          label: { en: 'RTSP IP cameras', vi: 'Camera IP RTSP' },
          detail: { en: 'Live video streams', vi: 'Luồng video trực tiếp' },
        },
        {
          label: { en: 'Frame processing', vi: 'Xử lý khung hình' },
          detail: {
            en: 'Frame capture and preprocessing with OpenCV',
            vi: 'Lấy và tiền xử lý khung hình bằng OpenCV',
          },
        },
        {
          label: { en: 'Detection model', vi: 'Mô hình phát hiện' },
          detail: { en: 'Deep learning detector (PyTorch, CUDA)', vi: 'Mô hình học sâu (PyTorch, CUDA)' },
        },
        {
          label: { en: 'Post-processing', vi: 'Hậu xử lý' },
          detail: { en: 'Fire / smoke bounding boxes', vi: 'Bounding box lửa / khói' },
        },
        {
          label: { en: 'Dashboard & alerts', vi: 'Dashboard & cảnh báo' },
          detail: {
            en: 'Web monitoring with automated fire warnings',
            vi: 'Giám sát trên web, cảnh báo cháy tự động',
          },
        },
      ],
      dataset: {
        en: 'Three independent fire & smoke datasets were prepared and processed with Roboflow, so models could be trained and compared across different data sources rather than a single one.',
        vi: 'Ba bộ dữ liệu lửa & khói độc lập được chuẩn bị và xử lý bằng Roboflow, giúp huấn luyện và so sánh mô hình trên nhiều nguồn dữ liệu khác nhau thay vì chỉ một nguồn.',
      },
      models: {
        en: 'Five object detection models were researched and compared: YOLO11n, Faster R-CNN, SSD300, RT-DETR and EfficientDet — covering one-stage, two-stage and transformer-based detectors.',
        vi: 'Nghiên cứu và so sánh 5 mô hình phát hiện đối tượng: YOLO11n, Faster R-CNN, SSD300, RT-DETR và EfficientDet — bao gồm các kiến trúc một giai đoạn, hai giai đoạn và dựa trên transformer.',
      },
      pipeline: [
        { en: 'Prepare 3 datasets with Roboflow', vi: 'Chuẩn bị 3 bộ dữ liệu bằng Roboflow' },
        { en: 'Train 5 detection models', vi: 'Huấn luyện 5 mô hình phát hiện' },
        { en: 'Evaluate on each dataset', vi: 'Đánh giá trên từng bộ dữ liệu' },
        { en: 'Compare accuracy & latency', vi: 'So sánh độ chính xác & độ trễ' },
        { en: 'Connect RTSP IP cameras', vi: 'Kết nối camera IP RTSP' },
        { en: 'Dashboard & automated warnings', vi: 'Dashboard & cảnh báo tự động' },
      ],
      metrics: [
        {
          name: 'Precision',
          description: {
            en: 'Share of predicted detections that are correct.',
            vi: 'Tỉ lệ dự đoán đúng trên tổng số dự đoán.',
          },
        },
        {
          name: 'Recall',
          description: {
            en: 'Share of real fire/smoke regions that were found.',
            vi: 'Tỉ lệ vùng lửa/khói thực tế được phát hiện.',
          },
        },
        {
          name: 'F1-score',
          description: {
            en: 'Harmonic mean of Precision and Recall.',
            vi: 'Trung bình điều hoà của Precision và Recall.',
          },
        },
        {
          name: 'mAP@50',
          description: {
            en: 'Mean Average Precision at IoU 0.5.',
            vi: 'Độ chính xác trung bình tại ngưỡng IoU 0.5.',
          },
        },
        {
          name: 'mAP@50:95',
          description: {
            en: 'mAP averaged over IoU 0.5–0.95 — stricter localisation.',
            vi: 'mAP trung bình trên IoU 0.5–0.95 — yêu cầu định vị chặt hơn.',
          },
        },
        {
          name: 'Latency',
          description: { en: 'Inference time per image.', vi: 'Thời gian suy luận cho mỗi ảnh.' },
        },
      ],
      results: [
        {
          value: '92.44%',
          metric: 'mAP@50',
          context: { en: 'YOLO11n · Dataset 1', vi: 'YOLO11n · Dataset 1' },
        },
        {
          value: '78.32%',
          metric: 'mAP@50:95',
          context: { en: 'YOLO11n · Dataset 1', vi: 'YOLO11n · Dataset 1' },
        },
        { value: '89.85%', metric: 'Precision' },
        { value: '86.42%', metric: 'Recall' },
      ],
      screenshots: [
        { caption: { en: 'Monitoring dashboard', vi: 'Bảng điều khiển giám sát' } },
        {
          caption: {
            en: 'Real-time detection on RTSP camera',
            vi: 'Phát hiện thời gian thực trên camera RTSP',
          },
        },
        { caption: { en: 'Automated fire warning', vi: 'Cảnh báo cháy tự động' } },
        { caption: { en: 'Model comparison', vi: 'So sánh mô hình' } },
      ],
      challenges: [
        {
          en: 'Visually similar objects — sunsets, lamps, red or orange surfaces — can be confused with fire.',
          vi: 'Các đối tượng có màu sắc tương tự như hoàng hôn, đèn, bề mặt đỏ/cam dễ bị nhầm với lửa.',
        },
        {
          en: 'Smoke is semi-transparent and has no fixed shape, making it harder to localise than flames.',
          vi: 'Khói bán trong suốt và không có hình dạng cố định nên khó định vị hơn ngọn lửa.',
        },
        {
          en: 'Balancing accuracy with inference latency for live RTSP streams.',
          vi: 'Cân bằng giữa độ chính xác và độ trễ suy luận cho luồng RTSP trực tiếp.',
        },
        {
          en: 'Keeping the comparison fair across five architectures and three datasets.',
          vi: 'Đảm bảo so sánh công bằng giữa 5 kiến trúc và 3 bộ dữ liệu.',
        },
      ],
      future: [
        { en: 'Optimise models for edge devices.', vi: 'Tối ưu mô hình cho thiết bị biên (edge).' },
        {
          en: 'Notification channels such as email or messaging apps.',
          vi: 'Kênh thông báo như email hoặc ứng dụng nhắn tin.',
        },
        {
          en: 'Reduce false alarms with temporal analysis across frames.',
          vi: 'Giảm cảnh báo sai bằng phân tích theo chuỗi khung hình.',
        },
      ],
    },
  },
  {
    slug: 'license-plate',
    index: '02',
    status: 'verified',
    accent: 'plate',
    period: { en: '07/2026 — 09/2026', vi: '07/2026 — 09/2026' },
    role: {
      en: 'Computer Vision Developer · Personal Project',
      vi: 'Computer Vision Developer · Dự án cá nhân',
    },
    title: { en: 'Automatic License Plate Recognition System', vi: 'Hệ thống nhận diện biển số xe tự động' },
    subtitle: { en: 'YOLOv8 · EasyOCR · Flask', vi: 'YOLOv8 · EasyOCR · Flask' },
    summary: {
      en: 'A Flask web application that detects and reads Vietnamese license plates from browser camera frames, then shows the annotated image, the plate number and its province or city.',
      vi: 'Ứng dụng web Flask phát hiện và đọc biển số xe Việt Nam từ khung hình camera trên trình duyệt, hiển thị ảnh đã đánh dấu, số biển và tỉnh/thành phố tương ứng.',
    },
    stack: ['Python', 'YOLOv8', 'OpenCV', 'EasyOCR', 'Flask', 'JavaScript'],
    highlights: [
      {
        en: 'Fine-tuned YOLOv8n on 525 labeled training images',
        vi: 'Fine-tune YOLOv8n trên 525 ảnh huấn luyện đã gán nhãn',
      },
      {
        en: '89.64% mAP@50 for plate detection on 133 validation images at epoch 30',
        vi: '89.64% mAP@50 cho phát hiện biển số trên 133 ảnh validation tại epoch 30',
      },
      {
        en: 'OpenCV preprocessing — upscaling, grayscale, bilateral filtering — before EasyOCR',
        vi: 'Tiền xử lý bằng OpenCV — phóng to, chuyển xám, lọc bilateral — trước khi đưa vào EasyOCR',
      },
      {
        en: 'Stable output: a plate is confirmed only after it appears at least 4 times in the last 10 OCR results',
        vi: 'Kết quả ổn định: biển số chỉ được xác nhận khi xuất hiện ít nhất 4 lần trong 10 kết quả OCR gần nhất',
      },
    ],
    features: [
      { en: 'Browser camera capture', vi: 'Lấy hình từ camera trên trình duyệt' },
      { en: 'License plate detection', vi: 'Phát hiện biển số' },
      { en: 'Vietnamese plate reading (OCR)', vi: 'Đọc biển số Việt Nam (OCR)' },
      { en: 'Province / city lookup', vi: 'Xác định tỉnh / thành phố' },
      { en: 'Annotated result image', vi: 'Ảnh kết quả có đánh dấu' },
      { en: 'OCR result stabilisation', vi: 'Ổn định kết quả OCR' },
    ],
    details: {
      problem: {
        en: 'Reading license plates by hand at parking lots, gates and checkpoints is slow and error-prone. An automatic system has to find the plate in a live camera frame, clean it up, read its characters correctly — and not flicker between different readings from one frame to the next.',
        vi: 'Việc đọc biển số thủ công tại bãi giữ xe, cổng ra vào và trạm kiểm soát chậm và dễ sai sót. Một hệ thống tự động cần tìm được biển số trong khung hình camera, làm rõ ảnh, đọc đúng ký tự — và không “nhảy” giữa các kết quả khác nhau qua từng khung hình.',
      },
      objectives: [
        {
          en: 'Detect license plates in browser camera frames.',
          vi: 'Phát hiện biển số trong khung hình camera của trình duyệt.',
        },
        { en: 'Read Vietnamese plate numbers with OCR.', vi: 'Đọc số biển xe Việt Nam bằng OCR.' },
        {
          en: 'Show the annotated image, plate number and province or city.',
          vi: 'Hiển thị ảnh đã đánh dấu, số biển và tỉnh/thành phố.',
        },
        {
          en: 'Produce a stable reading instead of per-frame noise.',
          vi: 'Cho ra kết quả ổn định thay vì nhiễu theo từng khung hình.',
        },
      ],
      architecture: [
        {
          label: { en: 'Browser camera', vi: 'Camera trình duyệt' },
          detail: { en: 'Frames sent from JavaScript', vi: 'Khung hình gửi từ JavaScript' },
        },
        {
          label: { en: 'Plate detection', vi: 'Phát hiện biển số' },
          detail: { en: 'Fine-tuned YOLOv8n', vi: 'YOLOv8n đã fine-tune' },
        },
        {
          label: { en: 'Preprocessing', vi: 'Tiền xử lý' },
          detail: {
            en: 'Upscale, grayscale, bilateral filter (OpenCV)',
            vi: 'Phóng to, chuyển xám, lọc bilateral (OpenCV)',
          },
        },
        {
          label: { en: 'OCR & stabilisation', vi: 'OCR & ổn định' },
          detail: {
            en: 'EasyOCR, confirmed at ≥4 of last 10 reads',
            vi: 'EasyOCR, xác nhận khi ≥4/10 lần đọc gần nhất',
          },
        },
        {
          label: { en: 'Result (Flask)', vi: 'Kết quả (Flask)' },
          detail: { en: 'Annotated image, plate, province/city', vi: 'Ảnh đánh dấu, số biển, tỉnh/thành' },
        },
      ],
      dataset: {
        en: '525 labeled training images and 133 validation images were used to fine-tune and evaluate the plate detector.',
        vi: 'Sử dụng 525 ảnh huấn luyện đã gán nhãn và 133 ảnh validation để fine-tune và đánh giá mô hình phát hiện biển số.',
      },
      models: {
        en: 'Plate detection uses YOLOv8n fine-tuned on the labeled dataset. Characters are read by EasyOCR from preprocessed plate crops.',
        vi: 'Phát hiện biển số dùng YOLOv8n được fine-tune trên tập dữ liệu đã gán nhãn. Ký tự được đọc bằng EasyOCR từ ảnh biển số đã tiền xử lý.',
      },
      pipeline: [
        { en: 'Label 525 training images', vi: 'Gán nhãn 525 ảnh huấn luyện' },
        { en: 'Fine-tune YOLOv8n', vi: 'Fine-tune YOLOv8n' },
        { en: 'Validate on 133 images', vi: 'Đánh giá trên 133 ảnh validation' },
        { en: 'Preprocess plate crops', vi: 'Tiền xử lý ảnh biển số' },
        { en: 'Read with EasyOCR', vi: 'Đọc bằng EasyOCR' },
        { en: 'Stabilise & serve via Flask', vi: 'Ổn định kết quả & trả về qua Flask' },
      ],
      metrics: [
        {
          name: 'mAP@50',
          description: {
            en: 'Mean Average Precision at IoU 0.5 for plate detection.',
            vi: 'Độ chính xác trung bình tại IoU 0.5 cho phát hiện biển số.',
          },
        },
        {
          name: 'OCR confirmation',
          description: {
            en: 'A plate is accepted only after ≥4 matches in the last 10 OCR results.',
            vi: 'Biển số chỉ được chấp nhận khi khớp ≥4 lần trong 10 kết quả OCR gần nhất.',
          },
        },
      ],
      results: [
        {
          value: '89.64%',
          metric: 'mAP@50',
          context: {
            en: 'YOLOv8n · 133 validation images · epoch 30',
            vi: 'YOLOv8n · 133 ảnh validation · epoch 30',
          },
        },
      ],
      screenshots: [
        {
          caption: {
            en: 'Plate detection from browser camera',
            vi: 'Phát hiện biển số từ camera trình duyệt',
          },
        },
        { caption: { en: 'Plate number & province result', vi: 'Kết quả số biển & tỉnh/thành' } },
      ],
      challenges: [
        {
          en: 'Plate crops are small — upscaling before OCR was needed for readable characters.',
          vi: 'Ảnh biển số cắt ra nhỏ — cần phóng to trước khi OCR để ký tự đủ rõ.',
        },
        {
          en: 'Camera noise hurts OCR — grayscale conversion and bilateral filtering reduce it while keeping edges sharp.',
          vi: 'Nhiễu từ camera làm giảm chất lượng OCR — chuyển xám và lọc bilateral giúp giảm nhiễu nhưng vẫn giữ nét cạnh.',
        },
        {
          en: 'OCR output flickers between frames — solved by voting over the last 10 results.',
          vi: 'Kết quả OCR thay đổi giữa các khung hình — giải quyết bằng cơ chế bỏ phiếu trên 10 kết quả gần nhất.',
        },
      ],
      future: [
        { en: 'Log recognised plates to a database.', vi: 'Lưu biển số đã nhận dạng vào cơ sở dữ liệu.' },
        { en: 'Support RTSP / IP camera streams.', vi: 'Hỗ trợ luồng camera IP / RTSP.' },
      ],
    },
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
