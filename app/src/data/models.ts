export interface CellModel {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  size: string;
  location: string;
  visibleInLM: string;
  accent: string;
  features: { name: string; detail: string }[];
  funFact: string;
  whereItOccurs: {
    text: string;
    habitat: string;
  };
  modelUrl: string;
  imageUrl: string;
  /** Kích thước tệp thực tế sau khi nén Draco (byte), dùng để ước tính tiến độ tải xuống */
  fileSize: number;
  /** Góc xoay mặc định quanh trục Y (radian); dùng để mô hình hiển thị ở góc nhìn phù hợp */
  defaultRotationY: number;
  /** Tỷ lệ hiển thị dựa trên kích thước chuẩn hóa, dùng để các mô hình có kích thước mặc định khác nhau */
  displayScale: number;
}

const BASE = import.meta.env.BASE_URL;
const asset = (p: string) => `${BASE}${p}`.replace(/\/+/g, '/');

export const MODELS: CellModel[] = [
  {
    id: 'plant-cell',
    name: 'Tế bào thực vật',
    subtitle: 'Tế bào nhân thực · Sinh vật tự dưỡng',
    category: 'Tế bào nhân thực',
    accent: '#7fb069',
    description:
      'Tế bào thực vật là đơn vị cơ bản cấu tạo nên cơ thể thực vật. Khác với tế bào động vật, nó có thành tế bào cứng, lục lạp có khả năng quang hợp và các không bào lớn lưu trữ chất dinh dưỡng và nước, giúp nó duy trì hình dạng và cung cấp năng lượng cho toàn bộ hệ sinh thái.',
    size: '10 – 100 micromét',
    location: 'Rễ, thân, lá, hoa, quả của thực vật',
    visibleInLM: 'Có',
    features: [
      { name: 'Thành tế bào', detail: 'Cấu tạo từ cellulose, cung cấp sự hỗ trợ hình dạng và bảo vệ cơ học' },
      { name: 'Lục lạp', detail: 'Nơi diễn ra quá trình quang hợp, chuyển hóa năng lượng ánh sáng thành chất hữu cơ' },
      { name: 'Không bào lớn', detail: 'Lưu trữ nước, đường, sắc tố, duy trì áp suất trương' },
      { name: 'Nhân tế bào', detail: 'Lưu trữ thông tin di truyền, điều hòa trao đổi chất và phân chia' },
      { name: 'Ti thể', detail: 'Nhà máy năng lượng của tế bào, thực hiện hô hấp hiếu khí' },
      { name: 'Lưới nội chất và bộ máy Golgi', detail: 'Tổng hợp, chế biến và vận chuyển protein' },
    ],
    funFact:
      'Một chiếc lá trưởng thành có thể chứa hàng triệu lục lạp, chúng làm cho mỗi hơi thở của Trái Đất trở nên ngọt ngào.',
    whereItOccurs: {
      text: 'Từ rêu đến những cây cổ thụ cao chọc trời, tế bào thực vật hiện diện khắp nơi để xây dựng nên màu xanh của đất mẹ.',
      habitat: 'Thực vật trên cạn · Tảo thủy sinh · Dương xỉ',
    },
    modelUrl: asset('models/plant-cell.glb'),
    imageUrl: asset('images/plant-cell.jpg'),
    fileSize: 6030628,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.4,
  },
  {
    id: 'animal-cell',
    name: 'Tế bào động vật',
    subtitle: 'Tế bào nhân thực · Sinh vật dị dưỡng',
    category: 'Tế bào nhân thực',
    accent: '#e8859a',
    description:
      'Tế bào động vật thiếu thành tế bào và lục lạp, phụ thuộc vào màng tế bào linh hoạt và sự phối hợp của các bào quan phong phú để hoàn thành quá trình trao đổi chất và vận động. Từ các tế bào cơ tim đang đập đến các tế bào thần kinh đệm trong vỏ não, chúng tạo nên những cơ thể sống phức tạp với sự đa dạng đáng kinh ngạc.',
    size: '10 – 30 micromét',
    location: 'Tất cả các mô và cơ quan của động vật',
    visibleInLM: 'Có',
    features: [
      { name: 'Màng tế bào', detail: 'Lớp kép phospholipid, kiểm soát có chọn lọc các chất ra vào' },
      { name: 'Nhân tế bào', detail: 'Trung tâm di truyền, bao gồm DNA và nhân con' },
      { name: 'Ti thể', detail: 'Sản sinh ATP, được gọi là "nhà máy điện của tế bào"' },
      { name: 'Lưới nội chất', detail: 'Lưới nội chất hạt tổng hợp protein, lưới nội chất trơn tổng hợp lipid' },
      { name: 'Bộ máy Golgi', detail: 'Trung tâm chế biến và phân loại protein' },
      { name: 'Lysosome', detail: '"Trạm tái chế" của tế bào, phân hủy các chất thải chuyển hóa' },
    ],
    funFact:
      'Một cơ thể người trưởng thành có khoảng 37 nghìn tỷ tế bào — mỗi giây chúng đều phối hợp với nhau, tạo nên "bạn" đang đọc dòng chữ này.',
    whereItOccurs: {
      text: 'Từ động vật nguyên sinh đơn bào đến cá voi, cơ thể của tất cả động vật đều được cấu tạo từ tế bào động vật.',
      habitat: 'Động vật có vú · Cá · Côn trùng · Chim',
    },
    modelUrl: asset('models/animal-cell.glb'),
    imageUrl: asset('images/animal-cell.jpg'),
    fileSize: 10673912,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.4,
  },
  {
    id: 'white-blood-cell',
    name: 'Bạch cầu',
    subtitle: 'Tế bào miễn dịch · Vệ sĩ của cơ thể',
    category: 'Tế bào miễn dịch',
    accent: '#c8a2d8',
    description:
      'Bạch cầu là thành viên cốt lõi của hệ thống miễn dịch, tuần tra trong máu và bạch huyết. Chúng có khả năng nhận diện các mầm bệnh xâm nhập, bảo vệ sự ổn định của cơ thể thông qua thực bào, giải phóng cytokine hoặc tiêu diệt chính xác.',
    size: '6 – 20 micromét',
    location: 'Máu, hệ bạch huyết, tủy xương',
    visibleInLM: 'Có',
    features: [
      { name: 'Nhân không đều', detail: 'Các phân nhóm khác nhau có dạng thùy hoặc hình móng ngựa' },
      { name: 'Màng tế bào và chân giả', detail: 'Có thể chủ động biến dạng, xuyên qua thành mao mạch' },
      { name: 'Túi thực bào', detail: 'Bao bọc và tiêu hóa vi khuẩn hoặc dị vật xâm nhập' },
      { name: 'Hạt bào tương', detail: 'Lưu trữ enzyme và peptide kháng khuẩn, giải phóng để tiêu diệt mầm bệnh' },
      { name: 'Ti thể', detail: 'Cung cấp năng lượng cần thiết cho các phản ứng miễn dịch' },
    ],
    funFact:
      'Một người trưởng thành khỏe mạnh tạo ra khoảng 100 tỷ bạch cầu mới mỗi ngày, gần gấp 12 lần dân số toàn cầu.',
    whereItOccurs: {
      text: 'Trong mỗi giọt máu đều có hàng nghìn bạch cầu đang bơi lội, tuần tra cơ thể bạn suốt ngày đêm.',
      habitat: 'Máu · Tủy xương · Lách · Hạch bạch huyết',
    },
    modelUrl: asset('models/white-blood-cell.glb'),
    imageUrl: asset('images/white-blood-cell.jpg'),
    fileSize: 10812336,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.4,
  },
  {
    id: 'neuron',
    name: 'Nơ-ron',
    subtitle: 'Tế bào có khả năng hưng phấn · Người truyền tin',
    category: 'Tế bào thần kinh',
    accent: '#f0a868',
    description:
      'Nơ-ron là đơn vị cơ bản của quá trình xử lý thông tin. Các sợi nhánh nhô ra giống như ăng-ten để nhận tín hiệu, trong khi sợi trục dài gửi các xung điện đi xa. Chúng dệt nên tri giác, trí nhớ và tư duy bằng ngôn ngữ hóa học và điện.',
    size: 'Thân tế bào 4 – 100 micromét, sợi trục có thể dài tới 1 mét',
    location: 'Não, tủy sống, hệ thần kinh ngoại biên',
    visibleInLM: 'Có (cần nhuộm)',
    features: [
      { name: 'Thân tế bào', detail: 'Bao gồm nhân và các bào quan chính, tích hợp tín hiệu đầu vào' },
      { name: 'Sợi nhánh', detail: 'Phân nhánh nhiều, nhận tín hiệu từ các nơ-ron khác' },
      { name: 'Sợi trục', detail: 'Truyền các xung điện, có thể kéo dài đến các phần xa của cơ thể' },
      { name: 'Bao myelin', detail: 'Đẩy nhanh tốc độ truyền dẫn, được bao bọc bởi tế bào Schwann hoặc tế bào thần kinh đệm ít nhánh' },
      { name: 'Khớp thần kinh (Synapse)', detail: 'Truyền tín hiệu cho tế bào tiếp theo thông qua các chất dẫn truyền thần kinh' },
    ],
    funFact:
      'Bộ não con người có khoảng 86 tỷ nơ-ron, số lượng kết nối giữa chúng vượt quá số lượng ngôi sao trong dải Ngân Hà.',
    whereItOccurs: {
      text: 'Từ mắt kép của loài bướm đến vỏ não của con người, nơ-ron cho phép động vật có khả năng cảm giác và tư duy.',
      habitat: 'Hệ thần kinh trung ương · Thần kinh ngoại biên · Cơ quan cảm giác',
    },
    modelUrl: asset('models/neuron.glb'),
    imageUrl: asset('images/neuron.jpg'),
    fileSize: 7359744,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.8,
  },
  {
    id: 'dna',
    name: 'DNA xoắn kép',
    subtitle: 'Phân tử di truyền · Bản thiết kế của sự sống',
    category: 'Đại phân tử sinh học',
    accent: '#9cc4e4',
    description:
      'DNA được cấu tạo từ hai chuỗi nucleotide bổ sung cho nhau, xoắn lại thành một chuỗi xoắn kép thanh nhã. Nó viết các hướng dẫn của sự sống thành bốn chữ cái A, T, G, C, cho phép thông tin được sao chép, biểu hiện và tiến hóa từ thế hệ này sang thế hệ khác qua hàng tỷ năm.',
    size: 'Đường kính khoảng 2 nm, chiều dài thay đổi tùy theo loài',
    location: 'Nhân tế bào, ti thể, lục lạp',
    visibleInLM: 'Chỉ có thể nhìn thấy dưới kính hiển vi điện tử',
    features: [
      { name: 'Khung xương xoắn kép', detail: 'Được cấu tạo bởi các gốc phosphate và đường deoxyribose xen kẽ nhau' },
      { name: 'Cặp bazơ', detail: 'A với T, G với C bắt cặp bổ sung qua liên kết hydro' },
      { name: 'Rãnh lớn và rãnh nhỏ', detail: 'Cấu trúc quan trọng để protein nhận diện DNA' },
      { name: 'Sao chép bán bảo tồn', detail: 'Mỗi lần sao chép đều giữ lại một chuỗi gốc làm khuôn mẫu' },
    ],
    funFact:
      'Nếu kéo thẳng DNA trong một tế bào, nó dài khoảng 2 mét; DNA của tất cả các tế bào trong cơ thể nối lại với nhau có thể đi đi về về giữa Trái Đất và Mặt Trời hàng trăm lần.',
    whereItOccurs: {
      text: 'Từ những vi khuẩn cổ xưa nhất đến từng tế bào trong cơ thể bạn, DNA đang thầm lặng bảo vệ mật mã của sự sống.',
      habitat: 'Vi khuẩn · Vi khuẩn cổ · Sinh vật nhân thực · Virus (một phần)',
    },
    modelUrl: asset('models/dna.glb'),
    imageUrl: asset('images/dna.jpg'),
    fileSize: 9977020,
    defaultRotationY: 0,
    displayScale: 1.2,
  },
  {
    id: 'human-heart',
    name: 'Tim người',
    subtitle: 'Cơ quan trung tâm · Hệ tuần hoàn',
    category: 'Cơ quan nội tạng',
    accent: '#d63031',
    description:
      'Tim là một cơ quan rỗng, cấu tạo từ cơ tim, đóng vai trò như một chiếc máy bơm hút và đẩy máu đi khắp cơ thể qua hệ thống mạch máu. Nó duy trì sự sống bằng cách cung cấp oxy và chất dinh dưỡng cho mọi tế bào.',
    size: 'Khoảng 12 x 8 x 6 cm',
    location: 'Lồng ngực, giữa hai phổi',
    visibleInLM: 'Có',
    features: [
      { name: 'Tâm thất', detail: 'Các ngăn dưới bơm máu ra khỏi tim' },
      { name: 'Tâm nhĩ', detail: 'Các ngăn trên nhận máu đổ về tim' },
      { name: 'Van tim', detail: 'Đảm bảo máu chảy theo một chiều nhất định' },
      { name: 'Động mạch chủ', detail: 'Động mạch lớn nhất đưa máu giàu oxy đi nuôi cơ thể' },
    ],
    funFact:
      'Trong một đời người trung bình, trái tim đập khoảng 2,5 tỷ lần và bơm đủ lượng máu để lấp đầy 3 bể chứa siêu lớn.',
    whereItOccurs: {
      text: 'Trái tim là động cơ vĩnh cửu của sự sống, hoạt động không ngừng nghỉ từ khi bạn còn là bào thai.',
      habitat: 'Động vật có vú · Chim · Bò sát (cấu tạo khác biệt)',
    },
    modelUrl: asset('models/heart.glb'),
    imageUrl: asset('images/heart.png'),
    fileSize: 7555476,
    defaultRotationY: 0,
    displayScale: 1.5,
  },
  {
    id: 'human-lungs',
    name: 'Phổi người',
    subtitle: 'Cơ quan hô hấp · Hệ hô hấp',
    category: 'Cơ quan nội tạng',
    accent: '#fab1a0',
    description:
      'Phổi là cơ quan chính trong hệ hô hấp, nơi diễn ra quá trình trao đổi khí giữa máu và không khí. Phổi giúp lấy oxy vào cơ thể và thải khí cacbonic ra ngoài thông qua hàng triệu phế nang.',
    size: 'Thể tích khoảng 4 - 6 lít',
    location: 'Lồng ngực, bao quanh tim',
    visibleInLM: 'Có',
    features: [
      { name: 'Phế quản', detail: 'Các ống dẫn khí chia nhánh vào phổi' },
      { name: 'Phế nang', detail: 'Nơi diễn ra trao đổi khí trực tiếp' },
      { name: 'Cơ hoành', detail: 'Cơ chính hỗ trợ quá trình hít thở' },
      { name: 'Màng phổi', detail: 'Lớp màng bảo vệ bao bọc lá phổi' },
    ],
    funFact:
      'Nếu trải phẳng toàn bộ bề mặt của phế nang trong phổi, diện tích của nó sẽ tương đương với một sân tennis.',
    whereItOccurs: {
      text: 'Mọi sinh vật trên cạn đều phụ thuộc vào cơ chế hô hấp để duy trì sự sống.',
      habitat: 'Động vật có vú · Chim · Bò sát',
    },
    modelUrl: asset('models/lung.glb'),
    imageUrl: asset('images/lung.png'),
    fileSize: 17147352,
    defaultRotationY: 0,
    displayScale: 1.2,
  },
  {
    id: 'human-liver',
    name: 'Gan người',
    subtitle: 'Nhà máy hóa chất · Hệ tiêu hóa',
    category: 'Cơ quan nội tạng',
    accent: '#b33939',
    description:
      'Gan là cơ quan nội tạng lớn nhất, đóng vai trò như một nhà máy hóa chất khổng lồ. Nó lọc máu, giải độc, sản xuất mật để tiêu hóa chất béo và lưu trữ năng lượng dưới dạng glycogen.',
    size: 'Nặng khoảng 1,4 – 1,6 kg',
    location: 'Phía trên bên phải ổ bụng',
    visibleInLM: 'Có',
    features: [
      { name: 'Thùy gan', detail: 'Các đơn vị chức năng chính của gan' },
      { name: 'Túi mật', detail: 'Nơi lưu trữ dịch mật do gan sản xuất' },
      { name: 'Tĩnh mạch cửa', detail: 'Đưa máu từ hệ tiêu hóa về gan để lọc' },
      { name: 'Tế bào gan', detail: 'Thực hiện hơn 500 chức năng khác nhau' },
    ],
    funFact:
      'Gan là cơ quan duy nhất trong cơ thể có khả năng tái tạo hoàn toàn. Chỉ cần còn lại 25% mô khỏe mạnh, nó có thể mọc lại kích thước ban đầu.',
    whereItOccurs: {
      text: 'Gan là bộ lọc quan trọng bảo vệ cơ thể khỏi các chất độc hại từ môi trường.',
      habitat: 'Động vật có xương sống',
    },
    modelUrl: asset('models/liver.glb'),
    imageUrl: asset('images/liver.png'),
    fileSize: 12513896,
    defaultRotationY: 0,
    displayScale: 1.3,
  },
  {
    id: 'human-kidney',
    name: 'Thận người',
    subtitle: 'Cơ quan bài tiết · Hệ bài tiết',
    category: 'Cơ quan nội tạng',
    accent: '#8e44ad',
    description:
      'Thận là cơ quan bài tiết chính, có hình hạt đậu. Thận lọc các chất thải từ máu để tạo thành nước tiểu, đồng thời điều hòa lượng nước, muối và nồng độ axit trong cơ thể.',
    size: 'Khoảng 10 – 12 cm',
    location: 'Vùng thắt lưng, hai bên cột sống',
    visibleInLM: 'Có',
    features: [
      { name: 'Bể thận', detail: 'Nơi thu thập nước tiểu trước khi xuống bàng quang' },
      { name: 'Vỏ thận', detail: 'Lớp ngoài chứa hàng triệu đơn vị lọc (nephron)' },
      { name: 'Động mạch thận', detail: 'Đưa máu từ tim đến thận để lọc' },
      { name: 'Niệu quản', detail: 'Ống dẫn nước tiểu từ thận xuống bàng quang' },
    ],
    funFact:
      'Mỗi ngày, hai quả thận của bạn lọc khoảng 180 lít máu, tương đương với thể tích của một bồn tắm lớn, để tạo ra khoảng 1,5 lít nước tiểu.',
    whereItOccurs: {
      text: 'Hệ bài tiết là bộ máy xử lý chất thải tối tân của cơ thể.',
      habitat: 'Động vật có xương sống',
    },
    modelUrl: asset('models/kidney.glb'),
    imageUrl: asset('images/kidney.png'),
    fileSize: 8078492,
    defaultRotationY: 0,
    displayScale: 1.2,
  },
  {
    id: 'human-stomach',
    name: 'Dạ dày',
    subtitle: 'Cơ quan tiêu hóa · Hệ tiêu hóa',
    category: 'Cơ quan nội tạng',
    accent: '#f39c12',
    description:
      'Dạ dày là một túi cơ co giãn, nơi thức ăn được nhào trộn với axit và enzyme để bắt đầu quá trình tiêu hóa hóa học. Nó có khả năng mở rộng kích thước đáng kinh ngạc để chứa lượng thực phẩm lớn.',
    size: 'Thể tích khoảng 1 – 1,5 lít',
    location: 'Vùng thượng vị, bên trái ổ bụng',
    visibleInLM: 'Có',
    features: [
      { name: 'Niêm mạc dạ dày', detail: 'Lớp màng tiết axit và bảo vệ thành dạ dày' },
      { name: 'Cơ thắt tâm vị', detail: 'Van ngăn thức ăn trào ngược lên thực quản' },
      { name: 'Cơ thắt môn vị', detail: 'Van kiểm soát thức ăn xuống ruột non' },
      { name: 'Nếp gấp dạ dày', detail: 'Giúp dạ dày giãn nở khi ăn no' },
    ],
    funFact:
      'Axit trong dạ dày (axit clohydric) mạnh đến mức có thể làm tan chảy một số loại kim loại. Lớp niêm mạc dạ dày phải được thay mới 2 tuần một lần để không bị chính axit này ăn mòn.',
    whereItOccurs: {
      text: 'Dạ dày là trạm trung chuyển và xử lý thức ăn đầu tiên của hệ tiêu hóa.',
      habitat: 'Động vật có xương sống',
    },
    modelUrl: asset('models/stomach.glb'),
    imageUrl: asset('images/stomach.png'),
    fileSize: 22690976,
    defaultRotationY: 0,
    displayScale: 1.4,
  },
];

export const DEFAULT_MODEL_ID = MODELS[0].id;