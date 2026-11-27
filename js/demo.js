// Dữ liệu và API chỉ-đọc cho Bản demo (100% tĩnh trên trình duyệt, không gọi máy chủ, không lưu thay đổi).
// Toàn bộ từ vựng và đoạn văn trong tệp này được biên soạn mới nguyên bản cho mục đích xem thử công khai.
(function (root) {
  const DEMO_USER = {
    email: 'demo@hoc-tu-vung',
    name: 'Khách xem thử',
    role: 'demo',
    role_label: 'Demo (không lưu)',
    reminder_hour: '22:00',
  };

  const DEMO_CONFIG = {
    pass_band: '6.5',
    reminder_hour: '22:00',
    maintenance: 'false',
    api_dictionary: 'off',
    api_datamuse: 'off',
    api_languagetool: 'on',
  };

  const UPDATED = '2026-11-27T00:00:00.000Z';

  // Danh mục bộ từ hiển thị trong bản demo:
  // - 2 bộ mẫu nổi bật (4 bộ con mở khoá, 4 bộ con làm mờ)
  // - 18 bộ VOL thật chỉ hiển thị tên + số từ ở trạng thái làm mờ/khoá (không chứa dữ liệu từ vựng).
  const OPEN_DECKS = [
    {
      deck_id: 'demo-R', parent_id: '', title: 'Bộ mẫu · IELTS Reading – Đô thị & Môi trường',
      description: 'Bộ mẫu mở xem thử đầy đủ Flashcard, Bảng từ, 4 kỹ năng & đoạn văn đục lỗ',
      visibility: 'public', builtin: true, word_count: 14, updated_at: UPDATED, can_edit: false, locked: false, demo_open: true,
    },
    {
      deck_id: 'demo-R-t01', parent_id: 'demo-R', title: 'Bộ mẫu · IELTS Reading – Đô thị & Môi trường – Test 1: Đô thị bền vững',
      description: 'Đoạn đọc mẫu về hạ tầng đô thị thích ứng khí hậu',
      visibility: 'public', builtin: true, word_count: 8, updated_at: UPDATED, can_edit: false, locked: false, demo_open: true,
    },
    {
      deck_id: 'demo-R-t02', parent_id: 'demo-R', title: 'Bộ mẫu · IELTS Reading – Đô thị & Môi trường – Test 2: Khí hậu & Năng lượng',
      description: 'Đoạn đọc mẫu về chuyển dịch năng lượng và chính sách xanh',
      visibility: 'public', builtin: true, word_count: 6, updated_at: UPDATED, can_edit: false, locked: false, demo_open: true,
    },
    {
      deck_id: 'demo-R-t03', parent_id: 'demo-R', title: 'Bộ mẫu · IELTS Reading – Đô thị & Môi trường – Test 3: Kiến trúc & Di sản',
      description: 'Khoá trong bản demo',
      visibility: 'public', builtin: true, word_count: 185, updated_at: UPDATED, can_edit: false, locked: true,
    },
    {
      deck_id: 'demo-R-t04', parent_id: 'demo-R', title: 'Bộ mẫu · IELTS Reading – Đô thị & Môi trường – Test 4: Sinh thái biển',
      description: 'Khoá trong bản demo',
      visibility: 'public', builtin: true, word_count: 210, updated_at: UPDATED, can_edit: false, locked: true,
    },
    {
      deck_id: 'demo-L', parent_id: '', title: 'Bộ mẫu · IELTS Listening – Học thuật & Công việc',
      description: 'Bộ mẫu mở xem thử đầy đủ Flashcard, Bảng từ, 4 kỹ năng & câu nghe đục lỗ',
      visibility: 'public', builtin: true, word_count: 12, updated_at: UPDATED, can_edit: false, locked: false, demo_open: true,
    },
    {
      deck_id: 'demo-L-t01', parent_id: 'demo-L', title: 'Bộ mẫu · IELTS Listening – Học thuật & Công việc – Test 1: Nghiên cứu đại học',
      description: 'Hội thoại hướng dẫn đề tài nghiên cứu sinh viên',
      visibility: 'public', builtin: true, word_count: 6, updated_at: UPDATED, can_edit: false, locked: false, demo_open: true,
    },
    {
      deck_id: 'demo-L-t02', parent_id: 'demo-L', title: 'Bộ mẫu · IELTS Listening – Học thuật & Công việc – Test 2: Công nghệ & Vận hành',
      description: 'Bài giảng ngắn về chuỗi cung ứng và vận hành hiện đại',
      visibility: 'public', builtin: true, word_count: 6, updated_at: UPDATED, can_edit: false, locked: false, demo_open: true,
    },
    {
      deck_id: 'demo-L-t03', parent_id: 'demo-L', title: 'Bộ mẫu · IELTS Listening – Học thuật & Công việc – Test 3: Tham quan bảo tàng',
      description: 'Khoá trong bản demo',
      visibility: 'public', builtin: true, word_count: 124, updated_at: UPDATED, can_edit: false, locked: true,
    },
    {
      deck_id: 'demo-L-t04', parent_id: 'demo-L', title: 'Bộ mẫu · IELTS Listening – Học thuật & Công việc – Test 4: Dự án cộng đồng',
      description: 'Khoá trong bản demo',
      visibility: 'public', builtin: true, word_count: 142, updated_at: UPDATED, can_edit: false, locked: true,
    },
  ];

  const LOCKED_VOLS = [
    ['v01-L', 'VOL 1 – Listening', 1179],
    ['v01-R', 'VOL 1 – Reading', 2402],
    ['v02-R', 'VOL 2 – Reading', 1534],
    ['v03-L', 'VOL 3 – Listening', 410],
    ['v03-R', 'VOL 3 – Reading', 939],
    ['v04-L', 'VOL 4 – Listening', 242],
    ['v04-R', 'VOL 4 – Reading', 435],
    ['v05-L', 'VOL 5 – Listening', 153],
    ['v05-R', 'VOL 5 – Reading', 855],
    ['v06-L', 'VOL 6 – Listening', 53],
    ['v06-R', 'VOL 6 – Reading', 259],
    ['v07-L', 'VOL 7 – Listening', 123],
    ['v07-R', 'VOL 7 – Reading', 677],
    ['v08-L', 'VOL 8 – Listening', 60],
    ['v08-R', 'VOL 8 – Reading', 981],
    ['v09-L', 'VOL 9 – Listening', 193],
    ['v09-R', 'VOL 9 – Reading', 525],
    ['v10-L', 'VOL 10 – Listening', 118],
  ].map(([deck_id, title, word_count]) => ({
    deck_id, parent_id: '', title, description: 'Đăng nhập để mở trọn bộ từ vựng VOL',
    visibility: 'public', builtin: true, word_count, updated_at: UPDATED, can_edit: false, locked: true,
  }));

  const DECKS = OPEN_DECKS.concat(LOCKED_VOLS);
  const DECK_MAP = Object.fromEntries(DECKS.map((d) => [d.deck_id, d]));

  function w(deck_id, family_id, order, section, headword, ipa, pos, meaning, example, collocation, synonyms, antonyms) {
    return {
      word_id: `${deck_id}-${String(order).padStart(4, '0')}`,
      deck_id, family_id, order, section, headword, ipa, pos,
      meaning, example, collocation, synonyms, antonyms,
      created_by: 'demo', updated_at: UPDATED,
    };
  }

  const WORDS = {
    'demo-R-t01': [
      w('demo-R-t01', 'demo-R-t01-0001', 1, 'PASSAGE 1 – Đô thị bền vững', 'resilient', '/rɪˈzɪliənt/', 'adj.',
        '1) adj. able to recover quickly after severe disruption or stress: có sức chống chịu, mau phục hồi\n2) adj. strong enough to withstand long-term pressure: bền bỉ, vững vàng',
        '1) Coastal cities are redesigning flood barriers to stay resilient during extreme storms. (Các thành phố ven biển đang thiết kế lại đê chắn lũ để duy trì sức chống chịu trong các cơn bão lớn.)\n2) Local suppliers proved remarkably resilient despite sudden transport disruptions. (Các nhà cung ứng địa phương tỏ ra bền bỉ đáng kể dù giao thông gián đoạn đột ngột.)',
        'Động từ + tính từ\nremain / prove resilient: duy trì / chứng tỏ sức chống chịu\nTính từ + danh từ\nresilient infrastructure / communities: hạ tầng / cộng đồng có sức chống chịu',
        'adaptable, durable, sturdy', 'fragile, vulnerable, brittle'),
      w('demo-R-t01', 'demo-R-t01-0001', 2, 'PASSAGE 1 – Đô thị bền vững', 'resilience', '/rɪˈzɪliəns/', 'n. (U)',
        '1) n. the capacity of a city, system, or person to recover swiftly from setbacks: sức chống chịu, khả năng phục hồi',
        '1) Urban parks boost flood resilience by absorbing heavy rainfall before drains overflow. (Công viên đô thị giúp tăng khả năng chống chịu lũ nhờ thấm hút mưa lớn trước khi cống quá tải.)',
        'build / strengthen resilience: xây dựng / củng cố sức chống chịu\neconomic / climate resilience: khả năng phục hồi kinh tế / thích ứng khí hậu',
        'toughness, adaptability, fortitude', 'fragility, vulnerability, weakness'),
      w('demo-R-t01', 'demo-R-t01-0003', 3, 'PASSAGE 1 – Đô thị bền vững', 'mitigate', '/ˈmɪtɪɡeɪt/', 'v.',
        '1) v. to make something harmful, unpleasant, or severe less intense: giảm nhẹ, làm dịu bớt',
        '1) Expanding tree cover helps mitigate summer heat waves across densely built districts. (Mở rộng mảng xanh giúp giảm nhẹ các đợt nắng nóng mùa hè ở những quận xây dựng dày đặc.)',
        'mitigate the effects / impact of sth: giảm nhẹ tác động của cái gì\nmitigate risks / hazards: giảm thiểu rủi ro / hiểm hoạ',
        'alleviate, lessen, ease', 'aggravate, intensify, worsen'),
      w('demo-R-t01', 'demo-R-t01-0003', 4, 'PASSAGE 1 – Đô thị bền vững', 'mitigation', '/ˌmɪtɪˈɡeɪʃn/', 'n. (U)',
        '1) n. the action of reducing the severity or seriousness of a problem: sự giảm nhẹ, biện pháp giảm thiểu',
        '1) Early risk mitigation saves municipalities far more money than emergency repairs later. (Giảm thiểu rủi ro từ sớm giúp chính quyền đô thị tiết kiệm hơn nhiều so với sửa chữa khẩn cấp về sau.)',
        'risk / flood mitigation: giảm thiểu rủi ro / lũ lụt\nmitigation measures / strategies: biện pháp / chiến lược giảm thiểu',
        'reduction, alleviation, relief', 'escalation, aggravation, intensification'),
      w('demo-R-t01', 'demo-R-t01-0005', 5, 'PASSAGE 1 – Đô thị bền vững', 'sustainable', '/səˈsteɪnəbl/', 'adj.',
        '1) adj. able to continue over a long period without depleting natural resources: bền vững, thân thiện dài hạn\n2) adj. able to be maintained at a steady level: duy trì ổn định được',
        '1) Planners now favour sustainable transit networks powered by clean electricity. (Các nhà quy hoạch nay ưu tiên mạng lưới giao thông bền vững chạy bằng điện sạch.)\n2) Rapid borrowing without steady revenue is rarely financially sustainable. (Vay mượn nhanh khi thiếu nguồn thu ổn định hiếm khi bền vững về tài chính.)',
        'sustainable development / growth: phát triển / tăng trưởng bền vững\nenvironmentally sustainable practices: thực hành bền vững với môi trường',
        'viable, renewable, enduring', 'unsustainable, destructive, short-lived'),
      w('demo-R-t01', 'demo-R-t01-0005', 6, 'PASSAGE 1 – Đô thị bền vững', 'sustainability', '/səˌsteɪnəˈbɪləti/', 'n. (U)',
        '1) n. the long-term balance between human activity and environmental preservation: tính bền vững',
        '1) True sustainability requires coordinating housing density, water reuse, and public transit. (Tính bền vững thực chất đòi hỏi phối hợp mật độ nhà ở, tái sử dụng nước và giao thông công cộng.)',
        'long-term sustainability: tính bền vững dài hạn\npromote / achieve sustainability: thúc đẩy / đạt được sự bền vững',
        'durability, viability, continuity', 'instability, depletion, wastefulness'),
      w('demo-R-t01', 'demo-R-t01-0007', 7, 'PASSAGE 1 – Đô thị bền vững', 'infrastructure', '/ˈɪnfrəstrʌktʃə(r)/', 'n. (U, C)',
        '1) n. the basic physical systems and facilities needed for a city or economy to operate: cơ sở hạ tầng',
        '1) Aging underground infrastructure struggles to cope with sudden population growth. (Hệ thống hạ tầng ngầm xuống cấp gặp khó khăn khi dân số tăng đột biến.)',
        'public / transport / digital infrastructure: hạ tầng công cộng / giao thông / số\ninvest in / upgrade infrastructure: đầu tư / nâng cấp cơ sở hạ tầng',
        'framework, facilities, network', '(không có từ trái nghĩa trực tiếp)'),
      w('demo-R-t01', 'demo-R-t01-0008', 8, 'PASSAGE 1 – Đô thị bền vững', 'alleviate', '/əˈliːvieɪt/', 'v.',
        '1) v. to make pain, congestion, or a serious difficulty less severe: làm giảm bớt, xoa dịu',
        '1) Dedicated bus lanes can quickly alleviate commuter congestion on arterial roads. (Làn xe buýt riêng có thể nhanh chóng giảm bớt ùn tắc đi làm trên các trục đường chính.)',
        'alleviate congestion / pressure / poverty: giảm bớt ùn tắc / áp lực / đói nghèo',
        'ease, relieve, soothe', 'exacerbate, worsen, heighten'),
    ],
    'demo-R-t02': [
      w('demo-R-t02', 'demo-R-t02-0001', 1, 'PASSAGE 2 – Khí hậu & Năng lượng', 'deteriorate', '/dɪˈtɪəriəreɪt/', 'v.',
        '1) v. to become steadily worse in quality, condition, or performance: xuống cấp, xấu đi',
        '1) Air quality tends to deteriorate rapidly when thermal inversions trap exhaust fumes. (Chất lượng không khí có xu hướng xấu đi nhanh chóng khi nghịch nhiệt giữ lại khí thải.)',
        'deteriorate rapidly / steadily: xấu đi nhanh chóng / đều đặn\nconditions deteriorate: điều kiện trở nên tồi tệ hơn',
        'worsen, decline, degrade', 'improve, recover, flourish'),
      w('demo-R-t02', 'demo-R-t02-0001', 2, 'PASSAGE 2 – Khí hậu & Năng lượng', 'deterioration', '/dɪˌtɪəriəˈreɪʃn/', 'n. (U, C)',
        '1) n. the gradual process of becoming worse: sự xuống cấp, sự suy thoái',
        '1) Unchecked soil deterioration reduces crop yields and threatens rural incomes. (Sự thoái hoá đất không được kiểm soát làm giảm sản lượng mùa màng và đe doạ thu nhập nông thôn.)',
        'rapid / environmental deterioration: sự suy thoái nhanh chóng / môi trường\nhalt / reverse deterioration: chặn đứng / đảo ngược sự xuống cấp',
        'decline, decay, degradation', 'improvement, recovery, restoration'),
      w('demo-R-t02', 'demo-R-t02-0003', 3, 'PASSAGE 2 – Khí hậu & Năng lượng', 'viable', '/ˈvaɪəbl/', 'adj.',
        '1) adj. capable of working successfully and practically over time: khả thi, có thể vận hành hiệu quả',
        '1) Falling battery prices have made grid-scale solar storage economically viable. (Giá pin giảm đã giúp việc lưu trữ điện mặt trời quy mô lưới điện trở nên khả thi về kinh tế.)',
        'economically / commercially viable: khả thi về kinh tế / thương mại\na viable alternative / option: một lựa chọn thay thế khả thi',
        'feasible, practical, workable', 'unfeasible, impractical, unworkable'),
      w('demo-R-t02', 'demo-R-t02-0004', 4, 'PASSAGE 2 – Khí hậu & Năng lượng', 'proliferate', '/prəˈlɪfəreɪt/', 'v.',
        '1) v. to increase rapidly in number or spread widely: gia tăng nhanh chóng, mọc lên rầm rộ',
        '1) Rooftop solar arrays began to proliferate once connection permits were simplified. (Hệ thống điện mặt trời áp mái bắt đầu nở rộ khi thủ tục đấu nối được đơn giản hoá.)',
        'proliferate rapidly / widely: tăng nhanh / lan rộng nhanh chóng',
        'multiply, mushroom, surge', 'dwindle, shrink, decline'),
      w('demo-R-t02', 'demo-R-t02-0005', 5, 'PASSAGE 2 – Khí hậu & Năng lượng', 'incentive', '/ɪnˈsentɪv/', 'n. (C, U)',
        '1) n. a reward or policy benefit that encourages people or firms to take action: động lực, chính sách khuyến khích',
        '1) Tax rebates provide a clear financial incentive for factories to cut emissions. (Ưu đãi thuế tạo động lực tài chính rõ ràng để các nhà máy cắt giảm phát thải.)',
        'financial / tax incentive: ưu đãi tài chính / thuế\nprovide / offer an incentive: tạo ra động lực khuyến khích',
        'inducement, stimulus, motivation', 'deterrent, disincentive, obstacle'),
      w('demo-R-t02', 'demo-R-t02-0006', 6, 'PASSAGE 2 – Khí hậu & Năng lượng', 'deplete', '/dɪˈpliːt/', 'v.',
        '1) v. to reduce the supply or amount of something by a large degree: làm cạn kiệt, rút cạn',
        '1) Excessive groundwater pumping can deplete coastal aquifers within a single decade. (Bơm nước ngầm quá mức có thể làm cạn kiệt tầng chứa nước ven biển chỉ trong một thập kỷ.)',
        'deplete natural resources / reserves: làm cạn kiệt tài nguyên / nguồn dự trữ\nseverely depleted: bị rút cạn nghiêm trọng',
        'exhaust, drain, consume', 'replenish, restore, refill'),
    ],
    'demo-L-t01': [
      w('demo-L-t01', 'demo-L-t01-0001', 1, 'SECTION 3 – Nghiên cứu đại học', 'allocate', '/ˈæləkeɪt/', 'v.',
        '1) v. to assign money, time, or resources for a particular purpose: phân bổ, cấp phát',
        '1) Supervisors advise students to allocate two full weeks for data verification. (Giảng viên hướng dẫn khuyên sinh viên phân bổ đủ hai tuần để kiểm tra số liệu.)',
        'allocate resources / funds / time to sth: phân bổ nguồn lực / kinh phí / thời gian cho',
        'assign, distribute, allot', 'withhold, retain, hoard'),
      w('demo-L-t01', 'demo-L-t01-0001', 2, 'SECTION 3 – Nghiên cứu đại học', 'allocation', '/ˌæləˈkeɪʃn/', 'n. (U, C)',
        '1) n. the act of distributing resources, or the share assigned: sự phân bổ, phần được cấp',
        '1) Clear budget allocation prevents unexpected shortfalls mid-semester. (Phân bổ ngân sách rõ ràng giúp tránh thiếu hụt bất ngờ giữa học kỳ.)',
        'resource / budget allocation: phân bổ nguồn lực / ngân sách\na fair allocation: sự phân chia hợp lý',
        'distribution, allotment, apportionment', 'deprivation, retention, confiscation'),
      w('demo-L-t01', 'demo-L-t01-0003', 3, 'SECTION 3 – Nghiên cứu đại học', 'scrutinize', '/ˈskruːtɪnaɪz/', 'v.',
        '1) v. to inspect or examine something very closely and thoroughly: xem xét kỹ lưỡng, soi xét',
        '1) Reviewers scrutinize every citation before accepting a paper for publication. (Người phản biện soi xét kỹ từng trích dẫn trước khi nhận đăng bài báo.)',
        'scrutinize data / evidence / figures: kiểm tra kỹ lưỡng dữ liệu / bằng chứng / số liệu',
        'examine, inspect, audit', 'skim, overlook, neglect'),
      w('demo-L-t01', 'demo-L-t01-0003', 4, 'SECTION 3 – Nghiên cứu đại học', 'scrutiny', '/ˈskruːtəni/', 'n. (U)',
        '1) n. careful and detailed examination: sự xem xét kỹ, sự giám sát chặt',
        '1) Research methods always come under intense scrutiny during oral defence panels. (Phương pháp nghiên cứu luôn chịu sự kiểm tra gắt gao tại hội đồng bảo vệ.)',
        'under close / intense scrutiny: dưới sự giám sát / kiểm tra gắt gao\nwithstand scrutiny: đứng vững trước sự soi xét',
        'inspection, examination, oversight', 'neglect, disregard, carelessness'),
      w('demo-L-t01', 'demo-L-t01-0005', 5, 'SECTION 3 – Nghiên cứu đại học', 'discrepancy', '/dɪˈskrepənsi/', 'n. (C)',
        '1) n. an unexpected difference between two figures, records, or accounts: sự sai lệch, điểm không khớp',
        '1) Auditors spotted a slight discrepancy between attendance sheets and lab logs. (Kiểm toán viên phát hiện một sai lệch nhỏ giữa bảng điểm danh và nhật ký phòng thí nghiệm.)',
        'a slight / major discrepancy between A and B: sai lệch nhỏ / lớn giữa A và B\nexplain / resolve a discrepancy: giải thích / xử lý điểm không khớp',
        'inconsistency, mismatch, divergence', 'consistency, agreement, uniformity'),
      w('demo-L-t01', 'demo-L-t01-0006', 6, 'SECTION 3 – Nghiên cứu đại học', 'compulsory', '/kəmˈpʌlsəri/', 'adj.',
        '1) adj. required by a rule or law; not optional: bắt buộc',
        '1) Lab safety orientation is compulsory for all incoming postgraduate students. (Buổi hướng dẫn an toàn phòng thí nghiệm là bắt buộc với mọi học viên cao học mới.)',
        'compulsory module / attendance / workshop: học phần / điểm danh / hội thảo bắt buộc',
        'mandatory, obligatory, required', 'optional, voluntary, elective'),
    ],
    'demo-L-t02': [
      w('demo-L-t02', 'demo-L-t02-0001', 1, 'SECTION 4 – Công nghệ & Vận hành', 'collaborate', '/kəˈlæbəreɪt/', 'v.',
        '1) v. to work jointly with other individuals or organisations toward a shared goal: hợp tác, phối hợp',
        '1) Software engineers collaborate closely with warehouse staff to spot workflow bottlenecks. (Kỹ sư phần mềm phối hợp chặt chẽ với nhân viên kho để phát hiện điểm nghẽn quy trình.)',
        'collaborate with sb on sth: hợp tác với ai về việc gì\ncollaborate closely: phối hợp chặt chẽ',
        'cooperate, partner, team up', 'compete, oppose, isolate'),
      w('demo-L-t02', 'demo-L-t02-0001', 2, 'SECTION 4 – Công nghệ & Vận hành', 'collaboration', '/kəˌlæbəˈreɪʃn/', 'n. (U, C)',
        '1) n. joint effort between people or teams to achieve a result: sự hợp tác',
        '1) Successful cross-team collaboration trimmed delivery times by almost a fifth. (Sự hợp tác liên nhóm hiệu quả đã rút ngắn thời gian giao hàng gần một phần năm.)',
        'in collaboration with sb: phối hợp cùng với ai\ncross-sector / close collaboration: hợp tác liên ngành / chặt chẽ',
        'cooperation, partnership, teamwork', 'rivalry, conflict, isolation'),
      w('demo-L-t02', 'demo-L-t02-0003', 3, 'SECTION 4 – Công nghệ & Vận hành', 'feasible', '/ˈfiːzəbl/', 'adj.',
        '1) adj. practical and realistic enough to carry out successfully: khả thi, làm được',
        '1) Night-time rail freight became feasible once automated loading cranes were installed. (Vận tải đường sắt ban đêm trở nên khả thi khi cần cẩu tự động được lắp đặt.)',
        'technically / financially feasible: khả thi về kỹ thuật / tài chính\nit is feasible to do sth: việc làm gì đó là khả thi',
        'achievable, practicable, viable', 'impossible, unfeasible, impractical'),
      w('demo-L-t02', 'demo-L-t02-0003', 4, 'SECTION 4 – Công nghệ & Vận hành', 'feasibility', '/ˌfiːzəˈbɪləti/', 'n. (U)',
        '1) n. the degree to which a proposed plan or project can actually be accomplished: tính khả thi',
        '1) Consultants presented a feasibility report before approving any warehouse expansion. (Nhóm tư vấn trình báo cáo tính khả thi trước khi phê duyệt mở rộng kho hàng.)',
        'a feasibility study / assessment: nghiên cứu / đánh giá tính khả thi\ntest / evaluate feasibility: kiểm định / đánh giá mức độ khả thi',
        'viability, practicality, workability', 'impossibility, impracticality, unworkability'),
      w('demo-L-t02', 'demo-L-t02-0005', 5, 'SECTION 4 – Công nghệ & Vận hành', 'streamline', '/ˈstriːmlaɪn/', 'v.',
        '1) v. to make a system or process simpler, faster, and more efficient: tinh giản, tối ưu hoá quy trình',
        '1) Digital customs forms streamline port clearance and cut truck waiting times. (Tờ khai hải quan số tinh giản thủ tục thông quan cảng và giảm thời gian chờ xe tải.)',
        'streamline operations / workflows / procedures: tinh giản vận hành / quy trình / thủ tục',
        'simplify, optimize, modernize', 'complicate, hinder, obstruct'),
      w('demo-L-t02', 'demo-L-t02-0006', 6, 'SECTION 4 – Công nghệ & Vận hành', 'fluctuate', '/ˈflʌktʃueɪt/', 'v.',
        '1) v. to rise and fall irregularly in number, price, or intensity: biến động, dao động',
        '1) Freight rates often fluctuate widely between peak retail seasons and winter lulls. (Cước vận tải thường biến động mạnh giữa mùa mua sắm cao điểm và giai đoạn chững mùa đông.)',
        'fluctuate sharply / wildly / between A and B: biến động mạnh / thất thường / giữa A và B',
        'vary, oscillate, swing', 'stabilize, plateau, remain steady'),
    ],
  };

  // Đoạn văn Reading & Transcript Listening tự biên soạn hoàn toàn mới; mỗi từ mở khoá đều xuất hiện trực tiếp trong đoạn tương ứng.
  const PASSAGES = {
    'demo-R-t01': [
      {
        part: 'Passage 1',
        en: 'Modern urban planners face growing pressure to build resilient cities as weather patterns become more volatile. Upgrading aging underground infrastructure is often the first priority because outdated drainage pipes fail quickly during torrential downpours. At the same time, investing in sustainable public transport reduces daily emissions without restricting commuter mobility.',
        vi: 'Các nhà quy hoạch đô thị hiện đại đối mặt áp lực ngày càng lớn trong việc xây dựng những thành phố có sức chống chịu khi thời tiết ngày càng thất thường. Nâng cấp hạ tầng ngầm xuống cấp thường là ưu tiên hàng đầu vì đường ống thoát nước lỗi thời dễ quá tải khi mưa lớn. Đồng thời, đầu tư vào giao thông công cộng bền vững giúp giảm phát thải hằng ngày mà không cản trở việc đi lại.',
      },
      {
        part: 'Passage 1',
        en: 'Green corridors and permeable pavements strengthen neighbourhood resilience by allowing rainwater to filter naturally into the soil. Extensive tree canopies also mitigate severe summer heat, keeping shaded streets noticeably cooler than exposed concrete avenues. Combined with priority bus lanes, these measures alleviate both flood risks and peak-hour traffic congestion.',
        vi: 'Các hành lang xanh và vỉa hè thấm nước củng cố khả năng chống chịu của khu dân cư nhờ cho phép nước mưa ngấm tự nhiên xuống đất. Tán cây rộng cũng làm giảm nhẹ nắng nóng mùa hè gay gắt, giữ những con phố rợp bóng mát hơn hẳn các đại lộ bê tông trống trải. Kết hợp với làn xe buýt ưu tiên, các giải pháp này giúp giảm bớt cả nguy cơ ngập úng lẫn ùn tắc giờ cao điểm.',
      },
      {
        part: 'Passage 1',
        en: 'Municipal economists point out that proactive mitigation costs far less over twenty years than repeated emergency reconstruction. Ultimately, long-term urban sustainability depends on coordinating housing density, water conservation, and reliable clean-energy grids.',
        vi: 'Các nhà kinh tế đô thị chỉ ra rằng biện pháp giảm thiểu chủ động tốn ít chi phí hơn nhiều trong vòng hai mươi năm so với việc liên tục tái thiết khẩn cấp. Cuối cùng, tính bền vững đô thị dài hạn phụ thuộc vào việc điều phối hài hoà mật độ nhà ở, bảo tồn nguồn nước và lưới điện sạch ổn định.',
      },
    ],
    'demo-R-t02': [
      {
        part: 'Passage 2',
        en: 'In several industrial valleys, air quality used to deteriorate steadily each winter as coal boilers operated around the clock. Meanwhile, unregulated water extraction threatened to deplete shallow aquifers that nearby farms relied upon during dry months.',
        vi: 'Tại nhiều thung lũng công nghiệp, chất lượng không khí từng xấu đi đều đặn mỗi mùa đông khi các lò hơi than vận hành suốt ngày đêm. Trong khi đó, việc khai thác nước thiếu kiểm soát đe doạ làm cạn kiệt các tầng nước ngầm nông mà nông trại lân cận phụ thuộc vào mùa khô.',
      },
      {
        part: 'Passage 2',
        en: 'To halt this environmental deterioration, regional authorities introduced clean-technology grants alongside stricter monitoring rules. Lower battery storage costs eventually made solar microgrids an economically viable replacement for diesel generators, giving local manufacturers a strong financial incentive to switch fuels.',
        vi: 'Để chặn đứng sự suy thoái môi trường này, chính quyền địa phương ban hành gói tài trợ công nghệ sạch cùng quy định giám sát chặt chẽ hơn. Chi phí lưu trữ pin giảm xuống cuối cùng đã biến lưới điện mặt trời quy mô nhỏ thành phương án thay thế khả thi về kinh tế cho máy phát diesel, tạo động lực tài chính rõ rệt để các nhà máy chuyển đổi nhiên liệu.',
      },
      {
        part: 'Passage 2',
        en: 'Within five years, community solar cooperatives began to proliferate across neighbouring districts, proving that cleaner power and steady local growth can advance side by side.',
        vi: 'Trong vòng năm năm, các hợp tác xã điện mặt trời cộng đồng bắt đầu nở rộ khắp các quận lân cận, chứng minh rằng năng lượng sạch hơn và tăng trưởng địa phương ổn định có thể song hành.',
      },
    ],
    'demo-L-t01': [
      {
        part: 'Section 3',
        en: 'TUTOR: Before collecting survey data, every undergraduate must complete a compulsory ethics workshop on campus. STUDENT: Should our group allocate more funding toward field interviews or digital recording equipment this term? TUTOR: A balanced allocation between participant incentives and transcription software usually yields the most reliable schedule.',
        vi: 'GIẢNG VIÊN: Trước khi thu thập dữ liệu khảo sát, mọi sinh viên đều phải hoàn thành buổi tập huấn đạo đức nghiên cứu bắt buộc tại trường. SINH VIÊN: Nhóm em nên phân bổ nhiều kinh phí hơn cho phỏng vấn thực địa hay thiết bị ghi âm số trong kỳ này ạ? GIẢNG VIÊN: Sự phân bổ cân bằng giữa quà cảm ơn người tham gia và phần mềm chép lời thường giúp lịch trình ổn định nhất.',
      },
      {
        part: 'Section 3',
        en: 'TUTOR: Remember to scrutinize every questionnaire response carefully before entering numbers into your summary table. STUDENT: Last semester our pilot trial uncovered a minor discrepancy between self-reported hours and system logs. TUTOR: Close scrutiny at this early stage prevents costly revisions when your final dissertation is reviewed.',
        vi: 'GIẢNG VIÊN: Hãy nhớ xem xét kỹ từng phiếu trả lời khảo sát trước khi nhập số liệu vào bảng tổng hợp. SINH VIÊN: Học kỳ trước, đợt thử nghiệm của tụi em phát hiện một điểm sai lệch nhỏ giữa số giờ tự khai và nhật ký hệ thống. GIẢNG VIÊN: Việc kiểm tra chặt ở giai đoạn đầu này giúp tránh phải chỉnh sửa tốn công khi luận văn cuối khoá được hội đồng đánh giá.',
      },
    ],
    'demo-L-t02': [
      {
        part: 'Section 4',
        en: 'LECTURER: Engineering teams now collaborate closely with logistics planners to shorten regional delivery delays across coastal hubs. This cross-sector collaboration allows smaller manufacturers to share automated warehouses without heavy upfront capital. Updated tracking software can also streamline customs inspections and reduce manual paperwork at busy ports.',
        vi: 'GIẢNG BÀI: Đội ngũ kỹ sư hiện hợp tác chặt chẽ với các nhà lập kế hoạch hậu cần để rút ngắn tình trạng chậm giao hàng tại các trung tâm ven biển. Sự hợp tác liên ngành này cho phép các nhà sản xuất nhỏ dùng chung kho tự động mà không cần vốn đầu tư ban đầu quá lớn. Phần mềm theo dõi mới cũng có thể tinh giản khâu kiểm tra hải quan và giảm giấy tờ thủ công ở các cảng bận rộn.',
      },
      {
        part: 'Section 4',
        en: 'However, seasonal shipping costs still fluctuate sharply whenever severe storms disrupt major maritime routes. Analysts therefore conduct a detailed feasibility study before expanding regional rail links into rural zones. Only solutions that remain financially feasible over ten operating years receive public infrastructure grants.',
        vi: 'Tuy nhiên, chi phí vận tải theo mùa vẫn biến động mạnh mỗi khi bão lớn làm gián đoạn các tuyến hàng hải chính. Do đó, các nhà phân tích thực hiện nghiên cứu tính khả thi chi tiết trước khi mở rộng tuyến đường sắt vùng về khu vực nông thôn. Chỉ những phương án duy trì được tính khả thi tài chính trong suốt mười năm vận hành mới nhận được vốn tài trợ hạ tầng công.',
      },
    ],
  };

  const COMMENTS = {
    'demo-R-t01-0001': [
      { comment_id: 'demo-c1', target: 'demo-R-t01-0001', email: 'hocvien.mau@demo', text: 'Trong IELTS Writing Task 2 hay dùng cụm "build climate-resilient cities" rất tự nhiên.', resolved: 'false', at: '2026-11-20T09:15:00.000Z' },
    ],
    'demo-L-t01-0001': [
      { comment_id: 'demo-c2', target: 'demo-L-t01-0001', email: 'trogiang.mau@demo', text: 'Lưu ý giới từ đi kèm: allocate sth TO/FOR sb/sth.', resolved: 'false', at: '2026-11-22T14:30:00.000Z' },
    ],
  };

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function isLockedDeck(deckId) {
    const d = DECK_MAP[deckId];
    return !d || !!d.locked;
  }

  function initialProgress(now) {
    const t = (now ? new Date(now) : new Date()).getTime();
    const isoAt = (hours) => new Date(t + hours * 3600 * 1000).toISOString();
    return {
      'demo-R-t01-0001': {
        word_id: 'demo-R-t01-0001', level: 2, contacts: 3, lapses: 0,
        first_seen_at: isoAt(-100), last_review_at: isoAt(-72),
        available_at: isoAt(-5), next_due_at: isoAt(-2), skill_cursor: 0, manual_override: false,
      },
      'demo-R-t01-0003': {
        word_id: 'demo-R-t01-0003', level: 1, contacts: 2, lapses: 0,
        first_seen_at: isoAt(-30), last_review_at: isoAt(-24),
        available_at: isoAt(-4), next_due_at: isoAt(-1), skill_cursor: 1, manual_override: false,
      },
      'demo-R-t02-0003': {
        word_id: 'demo-R-t02-0003', level: 3, contacts: 4, lapses: 0,
        first_seen_at: isoAt(-200), last_review_at: isoAt(-168),
        available_at: isoAt(-6), next_due_at: isoAt(-3), skill_cursor: 2, manual_override: false,
      },
      'demo-L-t01-0001': {
        word_id: 'demo-L-t01-0001', level: 0, contacts: 1, lapses: 0,
        first_seen_at: isoAt(-6), last_review_at: isoAt(-6),
        available_at: isoAt(-2), next_due_at: isoAt(-0.5), skill_cursor: 3, manual_override: false,
      },
      'demo-R-t01-0005': {
        word_id: 'demo-R-t01-0005', level: 4, contacts: 5, lapses: 0,
        first_seen_at: isoAt(-300), last_review_at: isoAt(-12),
        available_at: isoAt(48), next_due_at: isoAt(60), skill_cursor: 0, manual_override: false,
      },
      'demo-L-t01-0005': {
        word_id: 'demo-L-t01-0005', level: 5, contacts: 6, lapses: 0,
        first_seen_at: isoAt(-500), last_review_at: isoAt(-48),
        available_at: null, next_due_at: null, skill_cursor: 1, manual_override: false,
      },
      'demo-L-t02-0001': {
        word_id: 'demo-L-t02-0001', level: 2, contacts: 3, lapses: 0,
        first_seen_at: isoAt(-90), last_review_at: isoAt(-18),
        available_at: isoAt(24), next_due_at: isoAt(36), skill_cursor: 2, manual_override: false,
      },
    };
  }

  function err(code, message) {
    return Object.assign(new Error(message), { code });
  }

  function call(action, payload) {
    const p = payload || {};
    if (action === 'me') return { user: clone(DEMO_USER), config: clone(DEMO_CONFIG) };
    if (action === 'appInfo') return { invite_only: true };
    if (action === 'listDecks') return clone(DECKS);
    if (action === 'getProgress') return { items: initialProgress(new Date()), updated_at: UPDATED };
    if (action === 'deckWords') {
      const id = String(p.deck_id || '');
      const d = DECK_MAP[id];
      if (!d || d.locked) throw err('locked', 'Chủ điểm này bị khoá trong bản demo. Đăng nhập để mở trọn bộ 18 VOL.');
      const words = d.parent_id
        ? (WORDS[id] || [])
        : OPEN_DECKS.filter((k) => k.parent_id === id && !k.locked).flatMap((k) => WORDS[k.deck_id] || []);
      return { deck: clone(d), words: clone(words) };
    }
    if (action === 'deckPassages') {
      const id = String(p.deck_id || '');
      if (isLockedDeck(id)) return [];
      return clone(PASSAGES[id] || []);
    }
    if (action === 'commentCounts') {
      const id = String(p.deck_id || '');
      const out = {};
      Object.entries(COMMENTS).forEach(([wid, list]) => {
        if (wid.startsWith(id + '-') && list.length) out[wid] = list.length;
      });
      return out;
    }
    if (action === 'listComments') {
      return clone(COMMENTS[String(p.target || '')] || []);
    }
    if (action === 'saveProgress' || action === 'reportCost') {
      return { saved: false, demo: true };
    }
    throw err('demo', 'Bản demo chỉ xem thử — mọi thay đổi không được lưu. Đăng nhập để sử dụng đầy đủ.');
  }

  const api = { DEMO_USER, DEMO_CONFIG, DECKS, WORDS, PASSAGES, COMMENTS, isLockedDeck, initialProgress, call };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VolDemo = api;
})(typeof self !== 'undefined' ? self : this);
