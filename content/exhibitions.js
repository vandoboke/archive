// EXHIBITIONS
// Sửa chữ nằm giữa hai dấu ngoặc kép "...". Triển lãm mới nhất nằm trên cùng.
// format: "Exhibition", "Screening" hoặc "Performance".
// note:  dòng chữ nhỏ in nghiêng dưới tên (Co-curated with… / Part of…). Để "" nếu không có.
// page:  tên file trang riêng của triển lãm. Để "" nếu chưa có trang.
// Trong nội dung, dùng ngoặc kép cong “ ” thay cho ngoặc thẳng.
const EXHIBITIONS = [
  {
    no: "E021",
    year: "2026",
    title: "PSYPER LAB: The Society of the Spectacle",
    format: "Exhibition",
    note: "",
    artists: "Lại Diệu Hà",
    venue: "Galerie Quynh, Ho Chi Minh City, Vietnam",
    page: "psyper-lab.html"
  },
  {
    no: "E020",
    year: "2026",
    title: "Hanoi Children’s Palace: Towards an alternative master plan",
    format: "Exhibition",
    note: "Co-conceived with Lê Thuận Uyên, Phạm Minh Hiếu and X Zhu-Nowell · Part of Youth Palace, curated by X Zhu-Nowell with curatorial and implementation support from Karen Wang",
    artists: "Đỗ Văn Hoàng, Châu Hoàng, Gian Giữa, Lê Xuân Tiến, Nguyễn Hoàng Thiên Ngân, Nguyễn Trần Nam, Nguyễn Huy An, Như Lộc; with a special tribute display to the works of Lê Văn Lân",
    venue: "Rockbund Art Museum, Shanghai, China",
    page: "hcp-master-plan.html"
  },
  {
    no: "E019",
    year: "2025",
    title: "Phụ Lục through whose eyes?",
    format: "Exhibition",
    note: "Part of Phụ Lục Project",
    artists: "Phụ Lục",
    venue: "Nguyễn Art Foundation, Ho Chi Minh City, Vietnam",
    page: "phu-luc-through-whose-eyes.html"
  },
  {
    no: "E018",
    year: "2025",
    title: "SHUTTERSCAPE",
    format: "Exhibition",
    note: "Co-curated with Đặng Thùy Anh · Part of Photo Hanoi ’25 International Photography Biennale",
    artists: "Tong Wenmin, Flinh, Đặng Thùy Anh, Jamie Maxtone-Graham, Trần Quỳnh Nhi, Vũ Đức Toàn, Nguyễn Huy An, Nguyễn Đình Phương, Ngô Thành Bắc, Nhung Đinh, Phụ Lục",
    venue: "Vincom Center for Contemporary Art, Hanoi, Vietnam",
    page: "shutterscape.html"
  },
  {
    no: "E017",
    year: "2024",
    title: "Hanoi Children’s Palace: Nostalgia for the future",
    format: "Exhibition",
    note: "Co-curated with Lê Thuận Uyên and Phạm Minh Hiếu · Part of Hanoi Creative Design Festival 2024",
    artists: "Nguyễn Huy An, Nguyễn Thuỷ Tiên, Nguyễn Trần Nam, Lý Trang, Phan Thảo Nguyên and more than 100 artists, collectives and organisations",
    venue: "Hanoi Children’s Palace, Hanoi, Vietnam",
    page: "hcp-2024.html"
  },
  {
    no: "E016",
    year: "2024",
    title: "the_fierce_inner_child.mp4",
    format: "Screening",
    note: "Part of PALAPA: Slow Forward",
    artists: "LE-BAC-TAN, Nguyễn Duy Anh, Nguyễn Vũ Trụ, Phạm Nguyễn Anh Tú, Trương Minh Quý, Nguyễn Đức Huy, Lý Trang, Tạ Minh Đức, Vinatapes",
    venue: "Indeks Project Space, Bandung, Indonesia",
    page: "fierce-inner-child.html"
  },
  {
    no: "E015",
    year: "2023",
    title: "White Noise",
    format: "Exhibition",
    note: "",
    artists: "Đào Tùng, Trần Tuấn, Nguyễn Phương Linh, Lại Diệu Hà, Nguyễn Huy An, Dinh Q. Lê, Nguyễn Trần Nam, Jeamin Cha, Cam Xanh, Nguyễn Trung",
    venue: "Nguyễn Art Foundation, Ho Chi Minh City, Vietnam",
    page: "white-noise.html"
  },
  {
    no: "E014",
    year: "2023",
    title: "Overvoltage",
    format: "Exhibition",
    note: "Part of Hanoi Creative Design Festival 2023",
    artists: "Vy Trịnh",
    venue: "Gia Lâm Train Factory, Hanoi, Vietnam",
    page: "overvoltage.html"
  },
  {
    no: "E013",
    year: "2023",
    title: "Tương tương ngộ ngộ cá kho tộ, ngộ ngộ tương tương đậu kho tương",
    format: "Screening",
    note: "",
    artists: "Quỳnh Chi, Đan Nguyễn, Nguyễn Vũ Trụ, Vũ Đức Toàn, Hà Lan, Nguyễn Thuỷ Tiên, Nguyễn Hồng Quân, a blur cinema, Hoa Quỳnh Cinema, Linh Lê, Lê Xuân Tiến, Đỗ Văn Hoàng, Síu Phạm",
    venue: "Ô Cách Cinema, Á Space, Hanoi, Vietnam",
    page: "tuong-tuong-ngo-ngo.html"
  },
  {
    no: "E012",
    year: "2022",
    title: "IN:ACT Performance Art Festival 2022",
    format: "Performance",
    note: "Co-curated with Vũ Đức Toàn · Part of Nhà Sàn Collective’s Bến project for Documenta 15",
    artists: "Nguyễn Quốc Thành, Phan Đông Thái, Quỳnh Đông, Nguyễn Thuỷ Tiên, Đinh Thảo Linh, Kiều-Anh Nguyễn, Lem TragNguyen, Giang Nguyễn, Nguyễn Huy An, Đặng Thùy Anh, Nguyễn Hoàng Anh, Nguyễn Thị Diệp, Flinh, Nguyễn Hữu Hải Duy, La Mai, Lại Diệu Hà, Nhung Đinh, Đỗ Văn Hoàng, Nguyễn Đình Phương, Phạm Hải, Phụ Lục, Quang Quang, Nhi Lê, Dương Thanh Quang, Vũ Đức Toàn, Nguyễn Vũ Trụ, Phạm Nguyễn Anh Tú, Nguyễn Văn Thuỷ, Nguyễn Thanh Tâm",
    venue: "Nhà Sàn Collective & Á Space, Hanoi, Vietnam & Kassel, Germany",
    page: "in-act-2022.html"
  },
  {
    no: "E011",
    year: "2022",
    title: "Recursive Fables",
    format: "Exhibition",
    note: "",
    artists: "Hà Ninh Pham",
    venue: "A+ WORKS of ART, Kuala Lumpur, Malaysia",
    page: "recursive-fables.html"
  },
  {
    no: "E010",
    year: "2022",
    title: "My mama says I’m experimental",
    format: "Screening",
    note: "Co-curated with Lê Xuân Tiến and Phạm Nguyễn Anh Tú · Part of Saigon Experimental Film Festival IV",
    artists: "All films submitted to the festival",
    venue: "76 Ngọc Lâm Street, Hanoi, Vietnam",
    page: "my-mama-says.html"
  },
  {
    no: "E009",
    year: "2022",
    title: "Till later letters",
    format: "Exhibition",
    note: "",
    artists: "Bill Nguyễn, Lạc Hoàng, Nguyễn Thị Diệp, Nguyễn Hải Đăng, Red, Phạm Nguyễn Anh Tú, Mai Huyền Chi, Xuân Hạ",
    venue: "Á Space, Hanoi, Vietnam",
    page: "till-later-letters.html"
  },
  {
    no: "E008",
    year: "2021",
    title: "Tò he learns how to swim in Bình Quới",
    format: "Exhibition",
    note: "",
    artists: "Dương Thanh Quang, Đặng Thùy Anh, Chương Phạm, Nguyễn Hiếu Ngọc, Phan Thảo Nguyên",
    venue: "Bình Quới, Ho Chi Minh City, Vietnam",
    page: "tohe.html"
  },
  {
    no: "E007",
    year: "2021",
    title: "Trà đá hok mấy má (Gurls, wanna go for iced tea)",
    format: "Performance",
    note: "",
    artists: "Phạm Nguyễn Anh Tú, Heidi, Nguyễn Hồng Quân, Đặng Thùy Anh, Flinh, Nathan Collis, Khổng An Nhân",
    venue: "Huỳnh Thúc Kháng Street, Ho Chi Minh City, Vietnam",
    page: "tra-da-hok-may-ma.html"
  },
  {
    no: "E006",
    year: "2021",
    title: "Virtual Private Realms",
    format: "Exhibition",
    note: "Co-curated with Hà Ninh Pham",
    artists: "Lananh Lê, Din Sama, Nguyễn Đức Huy, mi-mimi, Nghĩa Đặng, Trịnh Cẩm Nhi, Hà Ninh Pham",
    venue: "Manzi Art Space, Hanoi, Vietnam",
    page: "virtual-private-realms.html"
  },
  {
    no: "E005",
    year: "2021",
    title: "Within / Between / Beneath / Upon",
    format: "Exhibition",
    note: "Co-curated with Bill Nguyễn",
    artists: "Thảo Nguyên Phan, Richard Streitmatter-Trần, Lê Hiền Minh; with a special display of Điềm Phùng Thị",
    venue: "The Factory Contemporary Arts Centre, Ho Chi Minh City, Vietnam",
    page: "within-between-beneath-upon.html"
  },
  {
    no: "E004",
    year: "2020",
    title: "An Ode to the Microscopic",
    format: "Screening",
    note: "",
    artists: "Nguyễn Đình Phương, Phạm Thu Hằng, Trần Thanh Hiên, Xuân Hạ, Tạ Minh Đức, Ostin Fam",
    venue: "Dcine, Ho Chi Minh City, Vietnam",
    page: "ode-to-the-microscopic.html"
  },
  {
    no: "E003",
    year: "2020",
    title: "Leaf Picking in the Ancient Forest",
    format: "Exhibition",
    note: "Co-curated with Lê Thuận Uyên",
    artists: "Võ Trân Châu",
    venue: "The Factory Contemporary Arts Centre, Ho Chi Minh City, Vietnam",
    page: "leaf-picking.html"
  },
  {
    no: "E002",
    year: "2019",
    title: "Silent Intimacy",
    format: "Exhibition",
    note: "",
    artists: "Đặng Thùy Anh",
    venue: "The Factory Contemporary Arts Centre, Ho Chi Minh City, Vietnam",
    page: "silent-intimacy.html"
  },
  {
    no: "E001",
    year: "2019",
    title: "Broken Relationships",
    format: "Exhibition",
    note: "",
    artists: "Nguyễn Ngọc Thạch",
    venue: "The Factory Contemporary Arts Centre, Ho Chi Minh City, Vietnam",
    page: ""
  },
];
