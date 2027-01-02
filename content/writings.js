// WRITINGS
// Sửa chữ nằm giữa hai dấu ngoặc kép "...". Bài mới nhất nằm trên cùng.
// format: "Essay", "Exhibition text", "Program text", "Review", "Conversation", "Letter", "Talk" hoặc "Picture book".
// language: ngôn ngữ của bài, ví dụ "EN", "VI", "EN / VI". Để "" nếu chưa rõ.
// publication: ấn phẩm đăng bài (sách, tạp chí, brochure…) hoặc sự kiện có bài talk.  publisher: nơi xuất bản hoặc bên tổ chức. Để "" nếu là bài viết độc lập (trang sẽ hiện N/A).
//   Chữ nằm giữa hai dấu * sẽ in nghiêng, ví dụ "*Tên ấn phẩm*, ed. Tên người".
// in:    số P của ấn phẩm trong content/publications.js, nếu bài nằm trong một ấn phẩm ở đó. Bỏ trống nếu không có.
// page:  trang hoặc file mà tên ấn phẩm dẫn tới, khi ấn phẩm không có trong content/publications.js. Bỏ trống nếu không có.
// also:  sự kiện thứ hai của cùng một bài talk (publication, page, publisher riêng). Bỏ trống nếu không có.
// link:  đường dẫn tới bài viết. Để "" nếu không có.
// Trong nội dung, dùng ngoặc kép cong “ ” thay cho ngoặc thẳng.
const WRITINGS = [
  {
    no: "W034",
    year: "2026",
    title: "PSYPER LAB: Lại Diệu Hà’s psychodrama therapy laboratories",
    format: "Essay",
    language: "EN / VI",
    publication: "*PSYPER LAB: The Society of the Spectacle*, exhibition catalogue",
    page: "psyper-lab.html",
    publisher: "Galerie Quynh",
    link: "https://drive.google.com/file/d/1Xjddjd5TAfnmj4VQxqJJBnlHHL8WM-iU/view"
  },
  {
    no: "W033",
    year: "2026",
    title: "White Noise: A proposal on looking",
    format: "Essay",
    language: "EN / VI",
    publication: "*Conference Proceedings: The First Conference on Curating in Vietnam*, eds. Vân Đỗ, Châu Hoàng, Linh Lê",
    in: "P010",
    publisher: "Á Space",
    link: "ccv-proceedings.html"
  },
  {
    no: "W032",
    year: "2026",
    title: "She lit my mouth without a word by Natalie Sasi Organ",
    format: "Exhibition text",
    language: "EN",
    publication: "Exhibition brochure",
    publisher: "ara contemporary",
    link: "https://aracontemporary.id/detail-exhibition.php?id=41"
  },
  {
    no: "W031",
    year: "2026",
    title: "Hanoi Children’s Palace: A system hack",
    format: "Essay",
    language: "EN",
    publication: "*Hanoi Children’s Palace: Towards an alternative master plan*, ed. Minh Nguyen",
    in: "P007",
    publisher: "Rockbund Art Museum",
    link: "hcp-zine.html"
  },
  {
    no: "W030",
    year: "2026",
    title: "Phụ Lục through whose eyes? An unfaithful translation",
    format: "Talk",
    language: "EN",
    publication: "*The afterlives of live performance: To exhibit or not to exhibit?*",
    page: "phu-luc.html",
    publisher: "Nguyễn Art Foundation",
    link: "https://nguyenartfoundation.com/education/the-afterlives-of-live-performance-to-exhibit-or-not-to-exhibit/"
  },
  {
    no: "W029",
    year: "2026",
    title: "Hanoi Children’s Palace: Nostalgia for “the New Socialist Human”",
    format: "Essay",
    language: "EN",
    publication: "*post: notes on art in a global context*, ed. Carlos Quijon, Jr.",
    publisher: "MoMA C-MAP",
    link: "https://post.moma.org/hanoi-childrens-palace-nostalgia-for-the-new-socialist-human/"
  },
  {
    no: "W028",
    year: "2026",
    title: "at arm’s length: an index to the appendix",
    format: "Essay",
    language: "EN",
    publication: "*Movement Research Performance Journal* Issue #62, *We Exist in the Ambivalence of Those Motherfuckers* (Autumn 2025/Winter 2026), eds. Anh Vo, maura nguyễn-donohue, Lumi Tan",
    in: "P006",
    publisher: "Movement Research",
    link: "https://movementresearch.org/publications/performance-journal/issue-62/"
  },
  {
    no: "W027",
    year: "2026",
    title: "Any historiographical project is a performative project: A proposal",
    format: "Essay",
    language: "EN",
    publication: "*Signs and Signals from Vietnam: Essays on Contemporary Art*, eds. Pamela N. Corey, Nora A. Taylor, Đỗ Tường Linh",
    in: "P005",
    publisher: "NUS Press",
    link: "https://nuspress.nus.edu.sg/products/signs-and-signals-from-vietnam"
  },
  {
    no: "W026",
    year: "2025",
    title: "Phụ Lục through whose eyes?",
    format: "Exhibition text",
    language: "EN",
    publication: "Exhibition catalogue",
    publisher: "Nguyễn Art Foundation",
    link: "https://freight.cargo.site/m/O2678681063036556460513192614264/PhuLuc_Catalogue_ENG.pdf"
  },
  {
    no: "W025",
    year: "2025",
    title: "Remembering Hoàng Ngọc Tú",
    format: "Essay",
    language: "EN",
    publication: "*A Guide to Living Well With All Beings*",
    publisher: "Heart of Glass & Gerimis Art Project",
    link: "https://drive.google.com/file/d/1eji2gZF_2OBX-KThOCnytB-lYCArbgnb/view"
  },
  {
    no: "W024",
    year: "2025",
    title: "Hanoi Children’s Palace: A love letter to Hanoi",
    format: "Essay",
    language: "EN",
    publication: "CHECK-IN 2025",
    publisher: "Art & Market",
    link: "https://www.artandmarket.net/my-own-words/2026/08/25/hanoi-childrens-palace-a-love-letter-to-hanoi"
  },
  {
    no: "W023",
    year: "2025",
    title: "Post-performance: Again, again, and again",
    format: "Talk",
    language: "EN / VI",
    publication: "*Translocal Performance Art Giswil 2025 – Im Handumdrehen*",
    page: "https://performanceart-giswil.ch/en/2025-en/",
    publisher: "Translocal Performance Art Giswil",
    also: {
      publication: "*Photo Hanoi ’25*",
      page: "https://photohanoi.com/en/talk-when-photography-is-beyond-documentation/",
      publisher: "Institut français du Vietnam"
    },
    link: ""
  },
  {
    no: "W022",
    year: "2024",
    title: "Hanoi Children’s Palace: Nostalgia for the future",
    format: "Essay",
    language: "VI",
    publication: "*Architecture Magazine*",
    publisher: "Vietnam Association of Architects",
    link: "https://www.tapchikientruc.com.vn/tac-gia-tac-pham/cung-thieu-nhi-ha-noi-hoai-niem-cho-tuong-lai.html"
  },
  {
    no: "W021",
    year: "2023",
    title: "Nurturing Artistic Frontiers: The Role of Independent Art Spaces in Shaping Vietnam’s Creative Landscape",
    format: "Essay",
    language: "EN",
    publication: "*Vietnam in Motion* Web Dossier, curated by Phuong Phan",
    publisher: "Heinrich Böll Stiftung Southeast Asia",
    link: "https://th.boell.org/en/2023/10/02/indie-art-spaces-vietnam"
  },
  {
    no: "W020",
    year: "2023",
    title: "White Noise",
    format: "Exhibition text",
    language: "EN",
    publication: "Exhibition brochure",
    publisher: "Nguyễn Art Foundation",
    link: "https://drive.google.com/file/d/1T_r-onvowTTxriKfYW2x4xycQ8JDtnjD/view"
  },
  {
    no: "W019",
    year: "2023",
    title: "Tương tương ngộ ngộ cá kho tộ, ngộ ngộ tương tương đậu kho tương",
    format: "Program text",
    language: "VI",
    publication: "*Tương tương ngộ ngộ…*, program booklet",
    in: "P003",
    publisher: "Á Space",
    link: "https://drive.google.com/file/d/19VZjK9K5gw2NgrOoisjZkyMK8WcbQct_/view"
  },
  {
    no: "W018",
    year: "2022",
    title: "A ‘Cosmos’ trip: Report from the field",
    format: "Essay",
    language: "EN / VI",
    publication: "*Lê Giang: Future Perfect*, exhibition catalogue",
    page: "https://drive.google.com/file/d/1OtRGQPRK2s-J3ryJAPn0AxvSSDjDGYiG/view",
    publisher: "The Factory Contemporary Arts Centre",
    link: "https://drive.google.com/file/d/1j9Srybr3i4_JpnbaKYzd4Vw6G3bqVnwo/view"
  },
  {
    no: "W017",
    year: "2022",
    title: "Space and Non-space: A reflection",
    format: "Essay",
    language: "EN",
    publication: "CHECK-IN 2022",
    publisher: "Art & Market",
    link: "https://drive.google.com/file/d/1-ypsHJYhTsvCwM2hHYQw3tPwFrrLv_ma/view"
  },
  {
    no: "W016",
    year: "2022",
    title: "On Stephane Gauger’s Owl and the Sparrow",
    format: "Essay",
    language: "EN / VI",
    publication: "*Like the Moon in a Night Sky 2022*",
    publisher: "Centre for Assistance and Development of Movie Talent (TPD Centre)",
    link: ""
  },
  {
    no: "W015",
    year: "2022",
    title: "Hà Ninh Pham: Recursive Fables",
    format: "Exhibition text",
    language: "EN",
    publication: "*Recursive Fables*, exhibition booklet",
    in: "P002",
    publisher: "A+ WORKS of ART",
    link: "https://drive.google.com/file/d/1A7Ql7c56w5VtywVh4yiS3v0ZukEYLmbm/view"
  },
  {
    no: "W014",
    year: "2021",
    title: "Virtual Private Realms",
    format: "Exhibition text",
    language: "EN",
    publication: "*Virtual Private Realms*, exhibition brochure",
    in: "P001",
    publisher: "Manzi Art Space",
    link: "https://drive.google.com/file/d/1y1TPuyl7-ylSLDpxr0zc_Tp9mJTItNe1/view"
  },
  {
    no: "W013",
    year: "2021",
    title: "An ode against forgetting: On Suzuki Yoi’s Songs Still Sung",
    format: "Review",
    language: "EN",
    publication: "*YIDFF ONLINE!*",
    publisher: "Yamagata International Documentary Film Festival",
    link: ""
  },
  {
    no: "W012",
    year: "2021",
    title: "Hiccups from the Last Resort: On Carolina Moscoso Briceño’s Night Shot",
    format: "Review",
    language: "EN",
    publication: "*YIDFF ONLINE!*",
    publisher: "Yamagata International Documentary Film Festival",
    link: ""
  },
  {
    no: "W011",
    year: "2021",
    title: "A specimen of performance: On Nhà Sàn Collective’s IN:ACT",
    format: "Essay",
    language: "EN / VI",
    publication: "Unpublished",
    publisher: "Nhà Sàn Collective",
    link: ""
  },
  {
    no: "W010",
    year: "2021",
    title: "A letter from Curatorial Xà quần to Chaosdowntown",
    format: "Letter",
    language: "VI",
    publication: "",
    publisher: "Curatorial Xà Quần",
    link: ""
  },
  {
    no: "W009",
    year: "2021",
    title: "Curators are not only making exhibitions?",
    format: "Essay",
    language: "VI",
    publication: "",
    publisher: "Curatorial Xà Quần",
    link: ""
  },
  {
    no: "W008",
    year: "2021",
    title: "Curatorial meandering: Letter exchange between Bill Nguyễn and Vân Đỗ",
    format: "Letter",
    language: "EN",
    publication: "*Within / Between / Beneath / Upon*",
    page: "within-between-beneath-upon.html",
    publisher: "The Factory Contemporary Arts Centre",
    link: "https://drive.google.com/file/d/14fUC6AQkuS6PyHeiIRfwUK2CtGP1UtpK/view"
  },
  {
    no: "W007",
    year: "2020",
    title: "Domestic Bliss: A confessional bliss of a national tragedy",
    format: "Review",
    language: "EN",
    publication: "Unpublished",
    publisher: "",
    link: "https://drive.google.com/file/d/1S3yObrRBl8ekBPMepdH9F1st6xrJpBXu/view"
  },
  {
    no: "W006",
    year: "2020",
    title: "At a distance: A conversation with Lê Thuận Uyên",
    format: "Conversation",
    language: "VI",
    publication: "*Măng Ta Journal* Issue #1",
    publisher: "Măng Ta Journal",
    link: ""
  },
  {
    no: "W005",
    year: "2020",
    title: "An ode to the microscopic",
    format: "Program text",
    language: "EN",
    publication: "Program booklet",
    publisher: "The Factory Contemporary Arts Centre",
    link: "https://drive.google.com/file/d/1fTKvMMPWfCxwbpcS0ZWDI7RmDoAHjM97/view"
  },
  {
    no: "W004",
    year: "2020",
    title: "Silent Intimacy",
    format: "Exhibition text",
    language: "EN",
    publication: "Exhibition brochure",
    publisher: "The Factory Contemporary Arts Centre",
    link: "https://drive.google.com/file/d/1uAobT2rGF2y0yJs61DPY4UVf-oe2s18F/view"
  },
  {
    no: "W003",
    year: "2019",
    title: "Puppetry as Alchemy: A conversation with Trang Linh Valerie",
    format: "Conversation",
    language: "EN",
    publication: "",
    publisher: "Hanoi Grapevine",
    link: "https://drive.google.com/file/d/1atsime7UtVSH0AF47kEiAfe6dif_bN7Q/view"
  },
  {
    no: "W002",
    year: "2019",
    title: "Tướng đổi thế rời: Drawing time through the figure",
    format: "Exhibition text",
    language: "EN",
    publication: "",
    publisher: "The Factory Contemporary Arts Centre",
    link: "https://drive.google.com/file/d/14Io2zjzYnohBDiwaqZHlGN19cIAZeurV/view"
  },
  {
    no: "W001",
    year: "2019",
    title: "The Contemporary that is Born Here: A conversation with Trần Kim Ngọc",
    format: "Conversation",
    language: "EN / VI",
    publication: "",
    publisher: "Hanoi Grapevine",
    link: "https://drive.google.com/file/d/1O_uhnZ9spOgjET0T8LqaOusv8rtMTyAi/view"
  },
];
