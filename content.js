/*
 AP STUDY HUB - ADD YOUR LINKS HERE
 ==================================

 Every lecture has TWO separate URL spaces:
   videoUrl = that lecture's video stream URL
   notesUrl = PDF notes for THAT lecture

 Every chapter has ONE dppUrl for the WHOLE chapter.

 Replace the empty quotes "" with your real URLs.
 Example:
 videoUrl: "https://your-host.com/science/ch2/lecture-1.mp4"
 notesUrl: "https://your-site.com/pdfs/ch2-lecture-1-notes.pdf"
 dppUrl:   "https://your-site.com/pdfs/ch2-full-dpp.pdf"

 Use a direct MP4 / browser-compatible stream URL for video.
*/

const STUDY_CONTENT = {
  subjects: [
    { id: "maths", name: "Mathematics", symbol: "∑", placeholderLectures: true, book: "Ganita Manjari – Part 1 & Part 2", chapters: [
    
      { no: 1, part: 1, title: "The World of Numbers", count: 2 },
      { no: 2, part: 1, title: "Exploring Algebraic Identities", count: 1 },
      { no: 3, part: 1, title: "I'm Up and Down, and Round and Round", count: 1 },
      { no: 4, part: 1, title: "Measuring Space: Perimeter and Area", count: 1 },
      { no: 5, part: 1, title: "The Mathematics of Maybe: Introduction to Probability", count: 1 },
      { no: 6, part: 1, title: "Predicting What Comes Next: Exploring Sequences and Progressions", count: 1 },
      { no: 7, part: 2, title: "Propositions and their Converses", count: 1 },
      { no: 8, part: 2, title: "How Quantities Combine: Understanding Data", count: 1 },
      { no: 9, part: 2, title: "The World of Algorithms", count: 1 },
      { no: 10, part: 2, title: "Quadrilaterals", count: 1 },
      { no: 11, part: 2, title: "Two Variables, One Line", count: 1 },
      { no: 12, part: 2, title: "Math of Space: Surface Area and Volume", count: 1 }
    ] },
   
    { id: "english", name: "English", symbol: "A", placeholderLectures: true, book: "Lectures coming soon", chapters: [] },
    { id: "hindi", name: "Hindi", symbol: "अ", placeholderLectures: true, book: "Lectures coming soon", chapters: [] },
    { id: "science", name: "Science", symbol: "⚛", chapters: [
      { no: 2, title: "Cell: The Building Block of Life", count: 7 },
      { no: 3, title: "Tissues in Action", count: 7 },
      { no: 4, title: "Describing Motion Around Us", count: 7 },
      { no: 5, title: "Exploring Mixtures and their Separation", count: 7 },
      { no: 6, title: "How Forces Affect Motion", count: 5 },
      { no: 7, title: "Work, Energy, and Simple Machines", count: 7 },
      { no: 8, title: "Journey Inside the Atom", count: 7 },
      { no: 9, title: "Atomic Foundations of Matter", count: 5, revision: true },
      { no: 10, title: "Sound Waves: Characteristics and Applications", count: 4 },
      { no: 11, title: "Reproduction: How Life Continues", count: 6 },
      { no: 12, title: "Patterns in Life: Diversity and Classification", count: 9 },
      { no: 13, title: "Earth as a System: Energy, Matter, and Life", count: null }
    ]},
    
    { id: "social-science", name: "Social Science", symbol: "◎", chapters: [
     
      { no: "sst-2", displayNo: 1, title: "Shaping of Earth's Surface", count: 6 },
      { no: "sst-3", displayNo: 2, title: "Early Humans and Beginning of Civilisation", count: 7 },
       { no: "sst-1", displayNo: 3, title: "Building Blocks of Economics", count: 6 },
      { no: "sst-4", displayNo: 4, title: "The Price Puzzle", count: 6 },
      { no: "sst-5", displayNo: 5, title: "Democracy", count: 5 },
      { no: "sst-6", displayNo: 6, title: "Atmosphere and Climate", count: 6 },
      { no: "sst-7", displayNo: 7, title: "Elections", count: 6 },
      { no: "sst-8", displayNo: 8, title: "State and Society", count: 11 },
      { no: "sst-9", displayNo: 9, title: "Oceans and Life", count: 5 },
      { no: "sst-10", displayNo: 10, title: "Managing Your Personal Finances", count: 7 },
      { no: "sst-11", displayNo: 11, title: "Resistance and Resilience", count: 8 },
      { no: "sst-12", displayNo: 12, title: "Governance and Public Policy", count: 5 },
      { no: "sst-13", displayNo: 13, title: "Life on Earth", count: 6 },
      { no: "sst-14", displayNo: 14, title: "From Idea to Startup", count: 5 }
    ] }
  ]
};

const CHAPTER_LINKS = {
  // CHAPTER 2 — Cell: The Building Block of Life (7 lectures)
  2: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4767048/177910889078975078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6590221_148_Cell%20-%20The%20Building%20Block%20of%20Life%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4767881/177919468459255078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1916139_148_Cell%20-%20The%20Building%20Block%20of%20Life%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4769116/177929220823275078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6174036_148_Cell%20-%20The%20Building%20Block%20of%20Life%20%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4772284/177971295560385078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//606769_148_Cell%20-%20The%20Building%20Block%20of%20Life%20_%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4773156/177979958615495078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4210728_148_Cell%20-%20The%20Building%20Block%20of%20Life%20%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4774305/177989598711835078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5375300_148_Cell%20-%20The%20Building%20Block%20of%20Life%20%20L6.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4777718/178031859097485078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6584437_148_Cell%20-%20The%20Building%20Block%20of%20Life%20_%20L7.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//17109_145_ACP%20Cell%20The%20Building%20Block%20of%20Life%20%281%29.pdf" // ONE DPP PDF for the complete chapter
  },

  // CHAPTER 3 — Tissues in Action (7 lectures)
  3: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4820872/178533914826745078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3304330_148_Introduction%20to%20Tissues%20%26%20Plant%20vs%20Animal%20Tissues%20%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4824797/178576074139955078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5255886_148_20260803180944715.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4825904/178584670854345078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6611752_148_Permanent%20Tissues%20-%20Protective%20Tissue%20%26%20Simple%20Permanent%20Tissues%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4827189/178594314958015078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6005210_148_Complex%20Permanent%20Tissues%20-%20Xylem%2C%20Phloem%20%26%20Tissue%20Systems%20%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4831410/178636605323785078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5828349_148_Animal%20Tissues%20-%20Epithelial%20%26%20Connective%20Tissues%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4832445/178645120199105078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7092923_148_Animal%20Tissues%20-%20Muscular%20%26%20Nervous%20Tissues%20%20L6.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4833755/178654839628725078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5076179_148_Musculoskeletal%20System%2C%20Skeletal%20System%20%26%20Types%20of%20Joints%20%20L7.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7711101_145_ACP%20TISSUE%20IN%20ACTION%20%28Prashant%20Kirad%29%20%281%29%20%281%29.pdf"
  },

  // CHAPTER 4 — Describing Motion Around Us (7 lectures)
  4: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4787382/178152767026288210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1352255_125_1-7.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4788206/178161384678848210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2725740_145_Motion%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4789314/178171017675068210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4631802_145_L3%20Motion.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4793363/178221931861618210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//187088_125_1-8.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4794468/178232974292908210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1737574_145_MOTION%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4797485/178274929957638210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1691063_125_1-10.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4799290/178292024552718210315/index_4.m3u8", notesUrl: "" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1697774_145_ACP%20Describing%20Motion%20Around%20Us%20%28Prashant%20Kirad%29%20%282%29.pdf"
  },

  // CHAPTER 5 — Exploring Mixtures and their Separation (7 lectures)
  5: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dylnd2lqy6eys.cloudfront.net/file_library/videos/vod_non_drm_ios/4808265/1784020710_7775721468952132/s/1784020591271_216562626330922300_video_VOD720p30.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4730178_148_Exploring%20Mixtures%20and%20Separation%20_%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4808473/178403310086526479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4830950_148_Exploring%20Mixtures%20and%20Separation%20_%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4809579/178413076164486479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5011562_148_Exploring%20mixtures%20and%20separation%20_%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4812852/178455157271496479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4438943_148_Exploring%20Mixtures%20and%20Separation%20L4%200.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4813907/178463810122346479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6643101_148_Exploring%20Mixtures%20and%20Separation%20_%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4815056/178473493679156479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6794664_148_Exploring%20Mixtures%20and%20Separation%20_%20L6.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4818672/178515595156736479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7124635_148_Exploring%20Mixtures%20and%20Separation%20_%20L7.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5437845_148_ACP%20Exploring%20Mixtures%20and%20their%20Separation%20%28Prashant%20Kirad%29.pdf"
  },

  // CHAPTER 6 — How Forces Affect Motion (5 lectures)
  6: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4837363/178697043076558210315/index_4.m3u8", notesUrl:"https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7209795_148_1.pdf"},
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4838397/178705658126408210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6089827_145_L2%20How%20Forces%20Affect%20Motion%20cLASS%209TH%20%282%29-compressed%20%281%29.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4839783/178715334549088210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5923326_145_1.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4844449/178757509328858210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6511303_145_L4%20How%20Forces%20Affect%20Motion%20cLASS%209TH-compressed.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4845594/178766114766998210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4058201_145_1.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3927299_145_ACP%20HOW%20FORCES%20AFFECT%20MOTION%20%28Prashant%20Kirad%29%20%285%29-compressed.pdf"
  },

  // CHAPTER 7 — Work, Energy, and Simple Machines (7 lectures)
  7: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4874073/178999471912058210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1070178_161_Work%2C_energy_and_simple_machine_PRASHANT_KIRAD_1_compressed.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4875423/179008088560478210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//946397_148_Work%2C%20Energy%2C%20and%20Simple%20Machines%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4877293/179017801727348210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4639555_148_1-20.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4887344/179068686596178210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//631466_161_L4_Work%2C_energy_and_simple_machine_PRASHANT_KIRAD_CLASS9_1_compressed.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4890198/179078174764848210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6992704_125_1-22.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4893538/179111517673058210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3484769_161_L5_Work%2C_energy_and_simple_machine_PRASHANT_KIRAD_CLASS9_compressed%20%281%29.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4894381/179120476271708210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1058639_161_L6%20Work%2C%20energy%20and%20simple%20machine%20%28PRASHANT%20KIRAD%29%20%20CLASS9%20%20%281%29%20%281%29.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3961851_161_Work%2C%20Energy%20and%20simple%20machine%20%20%28Prashant%20Kirad%29%20%284%29.pdf"
  },

  // CHAPTER 8 — Journey Inside the Atom (7 lectures)
  8: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4847256/178775941395076479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3067832_148_class%209%20ch-8%20lec-1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4850856/178809782345576479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5257576_148_Journey%20inside%20the%20atom%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4852233/178817570862136479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2405956_148_20260831165900512.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4861203/178887035155756479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//955134_147_Journey%20Inside%20The%20Atom%20_%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4862384/178895328766866479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3160133_147_Journey%20inside%20the%20atom%20_%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4865967/178930018895336479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4723203_148_class%209%20chemistry%20ch-8%20lec-6%20%281%29.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4866832/178939046166846479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//809801_148_Journey%20inside%20the%20atom%20L7.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3417940_145_journey%20of%20atoms%20ACP%20%20%284%29.pdf"
  },

  // CHAPTER 9 — Atomic Foundations of Matter (5 lectures + revision)
  9: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4911466/179293976228036479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3067832_148_class%209%20ch-8%20lec-1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4912414/179302285463936479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5257576_148_Journey%20inside%20the%20atom%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4913433/179310485432496479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2405956_148_20260831165900512.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4914792/179320221481996479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//955134_147_Journey%20Inside%20The%20Atom%20_%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4919486/179362514956446479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3160133_147_Journey%20inside%20the%20atom%20_%20L5.pdf" },
      { title: "Revision Lecture", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4920395/179371138268986479242/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4723203_148_class%209%20chemistry%20ch-8%20lec-6%20%281%29.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3417940_145_journey%20of%20atoms%20ACP%20%20%284%29.pdf"
  },

  // CHAPTER 10 — Sound Waves: Characteristics and Applications
10: {
  lectures: [
 {
      title: "Lecture 1",
      videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4933726/179552675127188210315/index_4.m3u8",
      notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3726775_125_1-24.pdf"
    },
   {
      title: "Lecture 2",
      videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4934753/179562208339668210315/index_4.m3u8",
      notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6597918_161_1%20%281%29.pdf"
    },
      {
      title: "Lecture 3",
      videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4939142/179604243279288210315/index_4.m3u8",
      notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//331011_161_1%20%282%29.pdf"
    },
    {
      title: "Lecture 4",
      videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4940067/179612878498658210315/index_4.m3u8",
      notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1682480_161_1%20%283%29.pdf"
    }
  ],
  dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7782514_161_Sound%20class%209%20ACP%20%28Prashant%20Kirad%29.pdf"
},
  // CHAPTER 11 — Reproduction: How Life Continues (6 lectures)
  11: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4895468/179128985048615078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3490261_148_Introduction%20-%20Reproduction.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4896773/179138704029555078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6575775_148_Reproduction%20How%20Life%20Continues%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4900592/179180810360635078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5947732_148_Reproduction%20How%20Life%20Continues%20%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4901671/179189434958385078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1631943_148_Reproduction%20%20How%20life%20continues%20%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4902967/179199039622315078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//661147_148_Reproduction%20How%20Life%20Continues%20%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4906316/179232275443195078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6253375_148_Reproduction%20How%20Life%20Continues%20%20L6_compressed.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7645725_161_ACP%20Reproduction%20Class%209%20%20%28Prashant%20Kirad%29%20by%20tulsi%20%282%29%20%281%29.pdf"
  },

  // CHAPTER 12 — Patterns in Life: Diversity and Classification (9 lectures)
  12: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4923671/179440991095325078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1080162_148_Patterns%20in%20Life_%20Diversity%20and%20Classification%20-%20Introduction.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4926355/179483157585115078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5941508_148_20261116180051150.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4927294/179491791612325078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4084429_148_20261117174843354.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4928643/179501493089275078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2817910_148_Patterns%20in%20Life_%20Diversity%20and%20Classification%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4929722/179509395645085078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2124702_148_Patterns%20in%20Life%20Diversity%20and%20Classification%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4930736/179517715285225078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1707713_148_20261120175054905.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4931505/179526386886345078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2644916_148_Patterns%20in%20Life%20Diversity%20and%20Classification%20%20L7%20%281%29.pdf"},
      { title: "Lecture 8", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4931790/179534906325605078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6851531_148_20261122173537878.pdf" },
      { title: "Lecture 9", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4932643/179543690961845078687/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2644921_148_20261123175831647.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6748428_161_Pattern%20in%20diversity%20ACP%20CLASS%209%20%283%29-compressed.pdf"
  },

  // CHAPTER 13 — Earth as a System: Energy, Matter, and Life
  // One lecture slot is provided; add more lecture objects if needed.
  13: {
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  }
};


// ==========================================
// SOCIAL SCIENCE — 14 CHAPTERS, 89 LECTURES
// ==========================================

// English, Mathematics and Hindi use their own scoped keys so chapter numbers
// never collide with Science or Social Science. One empty starter lecture slot
// is created for each chapter; add further lecture objects when URLs are ready.
for (const subjectId of ["english", "maths", "hindi"]) {
  const subject = STUDY_CONTENT.subjects.find(item => item.id === subjectId);
  if (!subject || !Array.isArray(subject.chapters)) continue;
  for (const chapter of subject.chapters) {
    CHAPTER_LINKS[`${subjectId}:${chapter.no}`] = {
      lectures: [
        { title: "Lecture 1", videoUrl: "", notesUrl: "" }
      ],
      dppUrl: ""
    };
  }
}

const SOCIAL_SCIENCE_LINKS = {

  // CHAPTER 1 — Building Blocks of Economics (6 Lectures)
  1: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4811352/178430240696326192080/index_4.m3u8", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4812019/178438917290666192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2669165_148_Building%20Blocks%20In%20Economics%20%20The%20Problems%20of%20Choice%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4816976/178490777256536192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3067195_148_Building%20Blocks%20of%20Economy%20%20The%20Problem%20of%20Choice%20%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4817629/178499362978656192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2989051_148_Building%20Blocks%20of%20Economy%20%20The%20Problem%20of%20Choice%20%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4822998/178551315238446192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3214424_148_Building%20Blocks%20of%20Economy%20%20The%20Problem%20of%20Choice%20%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4823965/178560036526486192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3677742_148_Building%20Blocks%20of%20Economy%20%20The%20Problem%20of%20Choice%20%20L6.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5548406_145_WPP%20-%20CLASS%209th%20Social%20Studies%20-%20%20Chapter%209%20-%20The%20Price%20Puzzle%20What%20Drives%20the%20Market.pdf"
  },

  // CHAPTER 2 — Shaping of Earth's Surface (6 Lectures)
  2: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4814097/178464871645201304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4750308_145_shaping%20oF%20the%20earth%20L6.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4814878/178472401583341304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4750308_145_shaping%20oF%20the%20earth%20L6.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4815865/178481048994321304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4750308_145_shaping%20oF%20the%20earth%20L6.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4818858/178516602452801304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4750308_145_shaping%20oF%20the%20earth%20L6.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4819855/178525316595001304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4750308_145_shaping%20oF%20the%20earth%20L6.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4820679/178532816361791304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4750308_145_shaping%20oF%20the%20earth%20L6.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5277746_145_WPP%20Shaping%20of%20the%20Earth%27s%20Surface.pdf"
  },

  // CHAPTER 3 — Early Humans and Beginning of Civilisation (7 Lectures)
  3: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4825023/178577142430201304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4826116/178585778037321304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4826973/178593365811561304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4828188/178602012970991304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4832673/178646289697281304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4833567/178653829544531304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4834564/178662461552911304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2306324_145_Early%20human%20L8.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//934237_145_WPP%20Early%20Humans%20and%20Beginning%20of%20Civilisation%20CLASS%20IX.pdf"
  },

  // CHAPTER 4 — The Price Puzzle (6 Lectures)
  4: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4829571/178611752089216192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1138861_148_The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4830276/178620451462356192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//384351_148_The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4835880/178672326012456192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4156836_148_The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4842197/178732705322326192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7236300_148_The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4843145/178741435142346192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4327471_148_The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4858032/178852214028916192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7125361_148_The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%20L6.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5725771_145_WPP%20-%20CLASS%209th%20Social%20Studies%20-%20%20Chapter%209%20-%20The%20Price%20Puzzle%20What%20Drives%20the%20Market%20%281%29.pdf"
  },

  // CHAPTER 5 — Democracy (5 Lectures)
  5: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4838643/178706765975261304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1844885_145_Democracy%20L5.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4839578/178714335838581304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1844885_145_Democracy%20L5.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4840731/178722934871081304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1844885_145_Democracy%20L5.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4845783/178767234074571304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1844885_145_Democracy%20L5.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4848431/178783447848521304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1844885_145_Democracy%20L5.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4245460_145_WPP-5%20Democracy%20CLASS%20IX.pdf"
  },

  // CHAPTER 6 — Atmosphere and Climate (6 Lectures)
  6: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4852941/178819061765591304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//852228_147_Oz%20am.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4859853/178878073475921304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//852228_147_Oz%20am.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4861080/178886712362341304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//852228_147_Oz%20am.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4862550/178895725056591304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//852228_147_Oz%20am.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4863775/178904356886741304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//852228_147_Oz%20am.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4865662/178921661597741304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//852228_147_Oz%20am.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4611478_161_WPP%20Atmosphere%20and%20climate.pdf"
  },

  // CHAPTER 7 — Elections (6 Lectures)
  7: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4866999/178939999963991304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4088952_148_Election%20class%209th%20final.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4868150/178947900311781304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4088952_148_Election%20class%209th%20final.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4869308/178956258451621304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4088952_148_Election%20class%209th%20final.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4870503/178964851396811304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4088952_148_Election%20class%209th%20final.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4871914/178974616134611304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4088952_148_Election%20class%209th%20final.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4874294/179000527554981304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4088952_148_Election%20class%209th%20final.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7672088_161_WPP%20ELECTIONS%20CLASS%20IX.pdf"
  },

  // CHAPTER 8 — State and Society (11 Lectures)
  8: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4875629/179009140947261304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4876962/179016667797371304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4879531/179026048736671304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4881935/179035026857331304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4882710/179042245114371304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4886006/179060931454431304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4887624/179069600062801304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 8", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4889599/179077266092041304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 9", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4891850/179085863744521304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 10", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4892702/179095627754991304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" },
      { title: "Lecture 11", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4893378/179104201429931304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2308938_148_State%20and%20Society%20Up%20to%201000%20CE%20%20L11.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4501189_161_WPP%20State%20and%20society%20class%20IX.pdf"
  },

  // CHAPTER 9 — Oceans and Life (5 Lectures)
  9: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4894571/179121440022711304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//319274_161_Oceans%20and%20Life%20L5.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4895683/179130053746451304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//319274_161_Oceans%20and%20Life%20L5.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4896583/179137848544211304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//319274_161_Oceans%20and%20Life%20L5.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4897736/179146346143331304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//319274_161_Oceans%20and%20Life%20L5.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4898879/179155845519761304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//319274_161_Oceans%20and%20Life%20L5.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4353973_161_WPP%20oceans%20and%20life%20CLASS%20IX.pdf"
  },

  // CHAPTER 10 — Managing Your Personal Finances (7 Lectures)
  10: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4900706/179181426535106192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//6945979_148_Managing%20Your%20Personal%20Finances%20%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4901804/179190011236536192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5413281_148_Managing%20your%20persona%20Finance%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4902825/179198225232226192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5189791_148_Managing%20Your%20Personal%20Finances%20%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4907120/179241835727536192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//22284_148_Managing%20Your%20Personal%20Finances%20%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4907448/179247843174886192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//5026701_148_Managing%20Your%20Personal%20Finance%20%20L5.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4908558/179259257116216192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4885768_148_Managing%20Your%20Personal%20Finance%20%20L6.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4912512/179302926717466192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4620892_148_Managing%20Your%20Finances%20%20L7.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//971524_161_WPP%20-%20CLASS%209th%20Social%20Studies%20-%20%20MANAGING%20YOUR%20PERSONAL%20FINANCES%20%281%29.pdf"
  },

  // CHAPTER 11 — Resistance and Resilience (8 Lectures)
  11: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4901901/179190621362611304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4902908/179198673674301304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4904084/179206930154001304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4905368/179216556085711304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4906121/179225116019471304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4907210/179242451341541304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 7", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4907553/179248893239141304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" },
      { title: "Lecture 8", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4908483/179258632846981304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2829676_148_gyegeydg.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1312429_161_WPP%20Resistance%20and%20Resilience%20%281000%E2%80%931700%20CE%29%20CLASS%20IX.pdf"
  },

  // CHAPTER 12 — Governance and Public Policy (5 Lectures)
  12: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4910641/179276945876501304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2801813_148_Governance%20and%20Public%20Policy%20%20L5.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4911226/179285621969841304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2801813_148_Governance%20and%20Public%20Policy%20%20L5.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4918023/179346101346601304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2801813_148_Governance%20and%20Public%20Policy%20%20L5.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4918415/179351892789221304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2801813_148_Governance%20and%20Public%20Policy%20%20L5.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4922245/179388200522621304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2801813_148_Governance%20and%20Public%20Policy%20%20L5.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7877846_161_WPP%20Governance%20and%20Public%20Policy%20CLASS%20IX.pdf"
  },

  // CHAPTER 13 — Life on Earth (6 Lectures)
  13: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4926524/179484323161321304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2543663_161_digraj%20sir.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4927535/179492980474351304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2543663_161_digraj%20sir.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4929631/179509043663971304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2543663_161_digraj%20sir.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4930929/179518875275381304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2543663_161_digraj%20sir.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4933833/179553468276021304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2543663_161_digraj%20sir.pdf" },
      { title: "Lecture 6", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4937030/179578650969841304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2543663_161_digraj%20sir.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2544849_161_WPP%20Life%20on%20Earth%20CLASS%20IX.pdf"
  },

  // CHAPTER 14 — From Idea to Startup (5 Lectures)
  14: {
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4913625/179311605081056192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4534589_148_From%20Ideas%20to%20Startup%20%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4914596/179319141027276192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3539885_148_From%20Ideas%20to%20Startup%20%20L2.pdf" },
      { title: "Lecture 3", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4919610/179363217826006192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3910643_148_From%20Ideas%20to%20Startup%20%20L3.pdf" },
      { title: "Lecture 4", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4920615/179372065524606192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4162362_148_From%20Ideas%20to%20Startup%20%20L4.pdf" },
      { title: "Lecture 5", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4921451/179379756392116192080/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1069170_148_20261104184142066_compressed_compressed.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//307258_161_WPP%20-%20CLASS%209th%20Social%20Studies%20-%20%20From%20Ideas%20to%20Startups.pdf"
  }

};

// ADD LINKS TO MAIN WEBSITE CONTENT
const socialScienceSubject = STUDY_CONTENT.subjects.find(
  subject => subject.id === "social-science"
);

for (const chapter of socialScienceSubject.chapters) {
  // Social Science content is keyed by displayNo (1–14), while each chapter
  // uses a unique sst-* ID so it never overwrites Science chapter links.
  const chapterLinks = SOCIAL_SCIENCE_LINKS[chapter.displayNo];
  if (chapterLinks) {
    CHAPTER_LINKS[chapter.no] = chapterLinks;
  }
}


// 9TH ABHAY BATCH 2027 — add this batch's links here.
// These are intentionally separate from CHAPTER_LINKS so AARAMBH links stay untouched.
const ABHAY_BATCH_CONFIG = {
  batchPhoto: "",   // optional: paste a photo link here. Or just save the photo as abhay-batch.webp (.jpg/.png) next to index.html
  liveStreamUrl: "",
  liveSessions: [
    { title: "Live Class 1", date: "", time: "", subject: "", streamUrl: "" },
    { title: "Live Class 2", date: "", time: "", subject: "", streamUrl: "" },
    { title: "Live Class 3", date: "", time: "", subject: "", streamUrl: "" }
  ],
  timetableImageUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/metaGallery//7603423_161_Harshita%20time%20table%209%20%26%2010%20%287%29.jpg",
  
};
// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD 9TH ABHAY LECTURES  (this table is ONLY for the Abhay batch)
// Every chapter below already has 2 lecture slots. Just paste your links
// between the empty quotes "":
//     videoUrl : the lecture video link
//     notesUrl : the PDF notes for that lecture
//     dppUrl   : ONE DPP PDF for the whole chapter
// Need a 3rd lecture? Copy a whole  { title: ..., videoUrl: "", notesUrl: "" }
// line, add a comma after the previous one and change the title.
// Anything left as "" shows "Coming Soon" on the website.
// AARAMBH links live in CHAPTER_LINKS above and are not touched here.
// ─────────────────────────────────────────────────────────────────────────────
const ABHAY_CHAPTER_LINKS = {

  // ======================  MATHEMATICS  ======================
  
  "maths:1": { // Chapter 1: The World of Numbers — YouTube Lecture 1; previous Lecture 2 and DPP retained
    lectures: [
      { title: "Lecture 1", videoUrl: 'https://www.youtube.com/watch?v=ai3lVTOROHY', notesUrl: "" },
      { title: "Lecture 2", videoUrl: "https://d1oxe6vjn5slmc.cloudfront.net/out/v1/add3f5cf95c748ea91e6117fd6ca7607/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//7753341_161_20261215184037568%20%281%29.pdf" }
    ],
    dppUrl: ""
  },
  "maths:4": { // Chapter 4: Exploring Algebraic Identities
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:5": { // Chapter 5: I'm Up and Down, and Round and Round
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:6": { // Chapter 6: Measuring Space: Perimeter and Area
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:7": { // Chapter 7: The Mathematics of Maybe: Introduction to Probability
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:8": { // Chapter 8: Predicting What Comes Next: Exploring Sequences and Progressions
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:9": { // Chapter 9: Propositions and their Converses
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:10": { // Chapter 10: How Quantities Combine: Understanding Data
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:11": { // Chapter 11: The World of Algorithms
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:12": { // Chapter 12: Quadrilaterals
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:13": { // Chapter 13: Two Variables, One Line
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "maths:14": { // Chapter 14: Math of Space: Surface Area and Volume
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },

 

  // ======================  SCIENCE  ======================
  "science:2": { // First Science chapter: Cell — YouTube Lecture 1; previous Lecture 2, notes and DPP retained
    lectures: [
      { title: "Lecture 1", videoUrl: 'https://www.youtube.com/watch?v=Ck9_9LflhyU', notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4721824_148_Cell%20The%20Building%20Block%20of%20Life%20L1.pdf" },
      { title: "Lecture 2", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4954187/179751329138788210315/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3220368_161_1%20%2810%29.pdf" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//1311350_161_NYQs-Cell%20the%20building%20block%20of%20life%20%28Prashant%20Kirad%29.pdf"
  },
  "science:3": { // Chapter 3: Tissues in Action
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:4": { // Chapter 4: Describing Motion Around Us
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4955190/179759906585018210315/index_4.m3u8", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//2268497_161_NYQs_Describing%20Motion%20Around%20Us%20%20%28Prashant%20Kirad%29.pdf"
  },
  "science:5": { // Chapter 5: Exploring Mixtures and their Separation
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:6": { // Chapter 6: How Forces Affect Motion
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:7": { // Chapter 7: Work, Energy, and Simple Machines
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:8": { // Chapter 8: Journey Inside the Atom
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:9": { // Chapter 9: Atomic Foundations of Matter
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:10": { // Chapter 10: Sound Waves: Characteristics and Applications
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:11": { // Chapter 11: Reproduction: How Life Continues
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:12": { // Chapter 12: Patterns in Life: Diversity and Classification
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "science:13": { // Chapter 13: Earth as a System: Energy, Matter, and Life
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },

  


  // ======================  SOCIAL SCIENCE  ======================
  "social-science:sst-1": { // Unerstanding social science //
      lectures: [
      { title: "Lecture 1", videoUrl: "https://dbil3go8szhu6.cloudfront.net/file_library/videos/channel_vod_non_drm_hls/4954402/179752270935261304992/index_4.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//3711983_147_Understanding%20Social%20Science.pdf" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-2": { // Shaping of Earth's Surface — YouTube Lecture 1; previous notes and remaining lecture slots retained
    lectures: [
      { title: "Lecture 1", videoUrl: 'https://www.youtube.com/watch?v=IPiyzfnYgmU', notesUrl: "https://dylnd2lqy6eys.cloudfront.net/1770981347/admin_v2/content/pdf//4391109_147_shaping%20of%20the%20Earths%20surface.pdf" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-3": { // Chapter 3: Early Humans and Beginning of Civilisation
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-4": { // Chapter 4: The Price Puzzle
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-5": { // Chapter 5: Democracy
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-6": { // Chapter 6: Atmosphere and Climate
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-7": { // Chapter 7: Elections
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-8": { // Chapter 8: State and Society
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-9": { // Chapter 9: Oceans and Life
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-10": { // Chapter 10: Managing Your Personal Finances
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-11": { // Chapter 11: Resistance and Resilience
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-12": { // Chapter 12: Governance and Public Policy
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-13": { // Chapter 13: Life on Earth
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
  "social-science:sst-14": { // Chapter 14: From Idea to Startup
    lectures: [
      { title: "Lecture 1", videoUrl: "", notesUrl: "" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },

  // ======================  IT & AI  ======================
  "it-ai:it-ai": { // IT & AI Lectures
    lectures: [
      { title: "Lecture 1", videoUrl: "https://dylnd2lqy6eys.cloudfront.net/file_library/videos/vod_non_drm_ios/4620676/1764944808_6283752610940380/sunny/1764944707775_426559148748704830_video_VOD720p30.m3u8", notesUrl: "https://dylnd2lqy6eys.cloudfront.net/new_migartion_pdf/540admin_v1/file_manager/pdf/262149145092893280.pdf" },
      { title: "Lecture 2", videoUrl: "", notesUrl: "" }
    ],
    dppUrl: ""
  },
};

// Safety net: any chapter added later still gets 2 empty slots automatically.
for (const subject of STUDY_CONTENT.subjects) {
  for (const chapter of subject.chapters) {
    const key = `${subject.id}:${chapter.no}`;
    if (!ABHAY_CHAPTER_LINKS[key]) {
      ABHAY_CHAPTER_LINKS[key] = {
        lectures: [
          { title: "Lecture 1", videoUrl: "", notesUrl: "" },
          { title: "Lecture 2", videoUrl: "", notesUrl: "" }
        ],
        dppUrl: ""
      };
    }
  }
}
