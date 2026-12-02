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
    { id: "maths", name: "Maths", symbol: "∑", chapters: [] },
    { id: "hindi", name: "Hindi", symbol: "अ", chapters: [] },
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
    { id: "english", name: "English", symbol: "A", chapters: [] },
    { id: "social-science", name: "Social Science", symbol: "◎", chapters: [] }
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
