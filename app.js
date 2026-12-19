const lockScreen = document.querySelector("#lockScreen");
const passcodeScreen = document.querySelector("#passcodeScreen");
const homeScreen = document.querySelector("#homeScreen");
const recorderScreen = document.querySelector("#recorderScreen");
const weiboScreen = document.querySelector("#weiboScreen");
const instagramScreen = document.querySelector("#instagramScreen");
const calendarScreen = document.querySelector("#calendarScreen");
const tiktokScreen = document.querySelector("#tiktokScreen");
const xiaohongshuScreen = document.querySelector("#xiaohongshuScreen");
const xiaohongshuFollowingScreen = document.querySelector("#xiaohongshuFollowingScreen");
const xiaohongshuNoteDetailScreen = document.querySelector("#xiaohongshuNoteDetailScreen");
const xiaohongshuPhotoDetailScreen = document.querySelector("#xiaohongshuPhotoDetailScreen");
const weatherScreen = document.querySelector("#weatherScreen");
const photosScreen = document.querySelector("#photosScreen");
const photoViewerScreen = document.querySelector("#photoViewerScreen");
const notesScreen = document.querySelector("#notesScreen");
const notesDetailScreen = document.querySelector("#notesDetailScreen");
const musicScreen = document.querySelector("#musicScreen");
const backFromMusic = document.querySelector("#backFromMusic");
const wechatScreen = document.querySelector("#wechatScreen");
const wechatApp = document.querySelector("#wechatApp");
const phoneScreen = document.querySelector("#phoneScreen");
const phoneApp = document.querySelector("#phoneApp");
const messagesScreen = document.querySelector("#messagesScreen");
const messagesApp = document.querySelector("#messagesApp");
const instagramReelScreen = document.querySelector("#instagramReelScreen");
const photosApp = document.querySelector("#photosApp");
const recorderApp = document.querySelector("#recorderApp");
const musicApp = document.querySelector("#musicApp");
const backFromRecorder = document.querySelector("#backFromRecorder");
const recorderPlayer = document.querySelector("#recorderPlayer");
const recorderPlayerName = document.querySelector("#recorderPlayerName");
const recorderList = document.querySelector("#recorderList");
const recorderProgress = document.querySelector("#recorderProgress");
const recorderElapsed = document.querySelector("#recorderElapsed");
const recorderRemaining = document.querySelector("#recorderRemaining");
const recorderPlayPause = document.querySelector("#recorderPlayPause");
const recorderPlayIcon = recorderPlayPause.querySelector(".recorder-play-icon");
const recorderPauseIcon = recorderPlayPause.querySelector(".recorder-pause-icon");
const recorderPlaybackMessage = document.querySelector("#recorderPlaybackMessage");
const recorderRewind = document.querySelector("#recorderRewind");
const recorderForward = document.querySelector("#recorderForward");
const recorderRecordings = [
  {
    id: "perfect",
    title: "perfect",
    audio: document.querySelector("#recorderAudioPerfect"),
    row: document.querySelector('[data-recording-id="perfect"]'),
  },
  {
    id: "heart-name",
    title: "刻在我心底的名字",
    audio: document.querySelector("#recorderAudioHeartName"),
    row: document.querySelector('[data-recording-id="heart-name"]'),
  },
];
let selectedRecorderRecording = null;
const weiboApp = document.querySelector("#weiboApp");
const instagramApp = document.querySelector("#instagramApp");
const calendarApp = document.querySelector("#calendarApp");
const tiktokApp = document.querySelector("#tiktokApp");
const xiaohongshuApp = document.querySelector("#xiaohongshuApp");
const backFromXiaohongshu = document.querySelector("#backFromXiaohongshu");
const xiaohongshuFollowingLink = document.querySelector("#openXiaohongshuFollowing");
const backFromXiaohongshuFollowing = document.querySelector("#backFromXiaohongshuFollowing");
const xiaohongshuAvatarButton = document.querySelector("#xiaohongshuAvatarButton");
const xiaohongshuAvatarViewer = document.querySelector("#xiaohongshuAvatarViewer");
const closeXiaohongshuAvatarButton = document.querySelector("#closeXiaohongshuAvatar");
const xiaohongshuNoteGrid = document.querySelector("#xiaohongshuNoteGrid");
const xiaohongshuNoteVideo = document.querySelector("#xiaohongshuNoteVideo");
const xiaohongshuNoteTitle = document.querySelector(".xiaohongshu-note-title");
const xiaohongshuNoteCaption = document.querySelector(".xiaohongshu-note-caption");
const backFromXiaohongshuNote = document.querySelector("#backFromXiaohongshuNote");
const toggleXiaohongshuNoteVideo = document.querySelector("#toggleXiaohongshuNoteVideo");
const xiaohongshuNoteProgress = document.querySelector("#xiaohongshuNoteProgress");
const xiaohongshuNoteVideoError = document.querySelector("#xiaohongshuNoteVideoError");
const openXiaohongshuNoteFullscreen = document.querySelector("#openXiaohongshuNoteFullscreen");
const closeXiaohongshuNoteFullscreen = document.querySelector("#closeXiaohongshuNoteFullscreen");
const xiaohongshuNoteDuration = document.querySelector("#xiaohongshuNoteDuration");
const xiaohongshuNoteCoauthor = document.querySelector("#xiaohongshuNoteCoauthor");
const xiaohongshuNoteCommentList = document.querySelector("#xiaohongshuNoteCommentList");
const openXiaohongshuNoteComment = document.querySelector("#openXiaohongshuNoteComment");
const toggleXiaohongshuNoteLike = document.querySelector("#toggleXiaohongshuNoteLike");
const openXiaohongshuNoteComments = document.querySelector("#openXiaohongshuNoteComments");
const xiaohongshuNoteCommentsDrawer = document.querySelector("#xiaohongshuNoteCommentsDrawer");
const closeXiaohongshuNoteComments = document.querySelector("#closeXiaohongshuNoteComments");
const closeXiaohongshuNoteCommentsBackdrop = document.querySelector("#closeXiaohongshuNoteCommentsBackdrop");
const openXiaohongshuNoteDrawerComment = document.querySelector("#openXiaohongshuNoteDrawerComment");
const backFromXiaohongshuPhoto = document.querySelector("#backFromXiaohongshuPhoto");
const xiaohongshuPhotoDetailMedia = document.querySelector("#xiaohongshuPhotoDetailMedia");
const xiaohongshuPhotoDetailImage = document.querySelector("#xiaohongshuPhotoDetailImage");
const xiaohongshuPhotoDetailPagination = document.querySelector("#xiaohongshuPhotoDetailPagination");
const xiaohongshuPhotoDetailTitle = document.querySelector("#xiaohongshuPhotoDetailTitle");
const xiaohongshuPhotoDetailCaption = document.querySelector("#xiaohongshuPhotoDetailCaption");
const toggleXiaohongshuPhotoTranslation = document.querySelector("#toggleXiaohongshuPhotoTranslation");
const xiaohongshuPhotoDetailAuthor = document.querySelector("#xiaohongshuPhotoDetailAuthor");
const xiaohongshuPhotoCommentList = document.querySelector("#xiaohongshuPhotoCommentList");
const toggleXiaohongshuPhotoLike = document.querySelector("#toggleXiaohongshuPhotoLike");
const openXiaohongshuPhotoComment = document.querySelector("#openXiaohongshuPhotoComment");
const xiaohongshuPhotoCommentModal = document.querySelector("#xiaohongshuPhotoCommentModal");
const closeXiaohongshuPhotoComment = document.querySelector("#closeXiaohongshuPhotoComment");
const xiaohongshuPhotoCommentForm = document.querySelector("#xiaohongshuPhotoCommentForm");
const xiaohongshuPhotoCommentInput = document.querySelector("#xiaohongshuPhotoCommentInput");
const sendXiaohongshuPhotoComment = document.querySelector("#sendXiaohongshuPhotoComment");
const xiaohongshuPhotoMentionPicker = document.querySelector("#xiaohongshuPhotoMentionPicker");
const toggleXiaohongshuPhotoMentionPicker = document.querySelector("#toggleXiaohongshuPhotoMentionPicker");
const selectShuyuanMention = document.querySelector("#selectShuyuanMention");
const xiaohongshuProfileName = document.querySelector(".xiaohongshu-profile-name h1");
let xiaohongshuActiveCommentList = xiaohongshuPhotoCommentList;
let xiaohongshuActiveCommentTrigger = openXiaohongshuPhotoComment;
const weatherApp = document.querySelector("#weatherApp");
const instagramPostScreen = document.querySelector("#instagramPostScreen");
const backFromInstagram = document.querySelector("#backFromInstagram");
const backFromInstagramPost = document.querySelector("#backFromInstagramPost");
const instagramAvatarButton = document.querySelector("#instagramAvatarButton");
const instagramAvatarViewer = document.querySelector("#instagramAvatarViewer");
const instagramFollowedBy = document.querySelector("#instagramFollowedBy");
const instagramProfileTabs = document.querySelector("#instagramProfileTabs");
const instagramPostGrid = document.querySelector("#instagramPostGrid");
const instagramPostMedia = document.querySelector(".instagram-post-media");
const backFromInstagramReel = document.querySelector("#backFromInstagramReel");
const instagramReelVideo = document.querySelector("#instagramReelVideo");
const instagramReelPoster = document.querySelector("#instagramReelPoster");
const instagramReelUnavailable = document.querySelector("#instagramReelUnavailable");
const instagramReelAuthor = document.querySelector("#instagramReelAuthor");
const instagramReelCaption = document.querySelector("#instagramReelCaption");
const instagramReelLikes = document.querySelector("#instagramReelLikes");
const instagramReelComments = document.querySelector("#instagramReelComments");
const instagramReelReposts = document.querySelector("#instagramReelReposts");
const instagramReelShares = document.querySelector("#instagramReelShares");
const backFromTiktok = document.querySelector("#backFromTiktok");
const backFromWeibo = document.querySelector("#backFromWeibo");
const weiboProfileTabs = document.querySelector("#weiboProfileTabs");
const weiboTabContent = document.querySelector("#weiboTabContent");
const weiboAlbum = document.querySelector("#weiboAlbum");
const weiboAlbumMonths = document.querySelector("#weiboAlbumMonths");
const weiboCoverButton = document.querySelector("#weiboCoverButton");
const weiboAvatarButton = document.querySelector("#weiboAvatarButton");
const weiboImageViewer = document.querySelector("#weiboImageViewer");
const closeWeiboImageViewerButton = document.querySelector("#closeWeiboImageViewer");
const weiboExpandedImage = document.querySelector("#weiboExpandedImage");
const weiboExpandedVideo = document.querySelector("#weiboExpandedVideo");
let currentWeiboPostImages = [];
let currentWeiboPostImageIndex = -1;
let weiboAlbumRendered = false;
let weiboImageSwipeStart = null;
let weiboImageBackdropPress = false;
let weiboLivePhotoTimer = null;
const tiktokCoverButton = document.querySelector("#tiktokCoverButton");
const tiktokAvatarButton = document.querySelector("#tiktokAvatarButton");
const tiktokImageViewer = document.querySelector("#tiktokImageViewer");
const closeTiktokImageViewerButton = document.querySelector("#closeTiktokImageViewer");
const tiktokExpandedImage = document.querySelector("#tiktokExpandedImage");
const tiktokExpandedVideo = document.querySelector("#tiktokExpandedVideo");
const tiktokVideoGrid = document.querySelector("#tiktokVideoGrid");
const notesApp = document.querySelector("#notesApp");
const newNoteButton = document.querySelector("#newNoteButton");
const backFromNotes = document.querySelector("#backFromNotes");
const notesDeleteOverlay = document.querySelector("#notesDeleteOverlay");
const deleteNoteTitle = document.querySelector("#deleteNoteTitle");
const cancelNoteDelete = document.querySelector("#cancelNoteDelete");
const confirmNoteDelete = document.querySelector("#confirmNoteDelete");
const backFromNoteDetail = document.querySelector("#backFromNoteDetail");
const noteDetailTitle = document.querySelector("#noteDetailTitle");
const noteDetailText = document.querySelector("#noteDetailText");
const noteEditor = document.querySelector("#noteEditor");
const undoNoteEdit = document.querySelector("#undoNoteEdit");
const notesContent = document.querySelector(".notes-content");
const photoGrid = document.querySelector("#photoGrid");
const photoViewerMedia = document.querySelector(".photo-viewer-media");
const photoCount = document.querySelector("#photoCount");
const viewerImage = document.querySelector("#viewerImage");
const viewerThumbnail = document.querySelector("#viewerThumbnail");
const tiktokVideoWorks = [
  { file: "4158df28822a62cae8f19385d422d501.mp4" },
  { file: "42002213d45d4c4b1ea261cfee68d8a8.mp4" },
  { file: "819324091a24fc2f90584e066d7a4ec3.mp4" },
  { file: "7162526555e2b47b30d6c08b42c3980e.mp4" },
  { file: "c075bad2c9d849043de127f7c96790dc.mp4" },
  { file: "4da7b3af08eed214478d6bc4f17888c4.mp4" },
  { file: "05c26b2f16998cad8dcccd4da5a7b023.mp4" },
  { file: "20340593cbdd06846ac9db8fe7534250.mp4" },
  { file: "88a1b537a3a0643c0f200a4648820abe.mp4" },
  { file: "528da797c00f0b5fbbc3ebc1a10567b0.mp4" },
  { file: "bd8f4e503fb98cbf6f82326589818c4b.mp4" },
  { file: "097374be6e4cb4b8192c0811a60b60fb.mp4" },
  { file: "066afc15e98587042be5f01e87b92b14.mp4" },
  { file: "418146aa021fbd6a4f52d4a02769cfab.mp4" },
  { file: "418845f62ea89783a4c2344b6d9c0b49.mp4" },
  { file: "95e912212d528bda287ab19316c0af84.mp4" },
  { file: "a30198adbb5ae1a554ea6bd48488a615.mp4" },
  { file: "362d1998e61d7e14912cc9b6f58f100c.mp4" },
  { file: "5261c0bf1966d3a654cc6fa0751efaa5.mp4" },
  { file: "cbf3253a7b59cbe9987a93a7f62b0564.mp4" },
  { file: "270440a6175cdf201b46dc5f27edbeed.mp4" },
  { file: "1dc3607980c604048a1930c6a847b4ca.mp4" },
  { file: "00094f86634f03cea84f7acd38faf435.mp4" },
  { file: "b5c6abbf6d3386923bfe676f5ff53a77.mp4" },
  { file: "9c5626458648b3fa220308f9a3ca8979.mp4" },
  { file: "67dff303a531818e34e8f4adf2a8c5b0.mp4" },
  { file: "ea5631ac5869f0340781361622b7ef57.mp4" },
  { file: "45ce04435cbbd2d5e0d1452ea89864e1.mp4" },
  { file: "9ae67c84c94703d01d4086c2124a0217.mp4" },
];
const xiaohongshuNoteWorks = [
  { file: "note-01.png", likeBottom: 5 },
  { file: "note-02.png", likeBottom: 6.3 },
  { file: "note-03.png", likeBottom: 4.9 },
  { file: "note-04.png", likeBottom: 5 },
  { file: "note-05.png", likeBottom: 7 },
  { file: "note-06.png", likeBottom: 8.7 },
  { file: "note-16.png", likeBottom: 7.1 },
  { file: "note-07.png", likeBottom: 4.3 },
  { file: "note-08.png", likeBottom: 7 },
  { file: "note-09.png", likeBottom: 5.3 },
  { file: "note-10.png", likeBottom: 7.7 },
  { file: "note-11.png", likeBottom: 5.2 },
  { file: "note-12.png", likeBottom: 8.5, likeLeft: 72 },
  { file: "note-13.png", likeBottom: 7.6 },
  { file: "note-14.png", likeBottom: 5.2 },
  { file: "note-15.png", likeBottom: 5.6 },
];
const xiaohongshuVideoNotes = {
  "note-01.png": {
    title: "一切",
    videoSrc: "assets/xiaohongshu-videos/note-01-with-audio.mp4",
    liked: true,
    comments: [],
  },
  "note-03.png": {
    title: "8️⃣🕗",
    videoSrc: "assets/xiaohongshu-videos/12月15日.mp4",
    liked: false,
    comments: [],
  },
  "note-05.png": {
    title: "马来西亚vlog",
    videoSrc: "assets/xiaohongshu-videos/note-01-malaysia-vlog.mp4",
    poster: "assets/xiaohongshu-videos/note-01-malaysia-vlog-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    durationLabel: "38:37",
    liked: true,
    comments: [],
  },
  "note-06.png": {
    title: "普吉岛vlog⬇️",
    caption: "#vlog #普吉岛",
    videoSrc: "assets/xiaohongshu-videos/phuket-vlog.mp4",
    poster: "assets/xiaohongshu-videos/phuket-vlog-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    liked: true,
    comments: [],
  },
  "note-08.png": {
    title: "vlog曼谷篇day2",
    caption: "#曼谷 #旅游 #vlog",
    videoSrc: "assets/xiaohongshu-videos/bangkok-vlog-day2.mp4",
    poster: "assets/xiaohongshu-videos/bangkok-vlog-day2-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    liked: true,
    comments: [],
  },
  "note-10.png": {
    title: "vlog曼谷篇day1",
    caption: "#曼谷 #旅游 #vlog",
    videoSrc: "assets/xiaohongshu-videos/bangkok-vlog-day1.mp4",
    poster: "assets/xiaohongshu-videos/bangkok-vlog-day1-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    liked: true,
    comments: [],
  },
  "note-12.png": {
    title: "vlog⬇️集",
    caption: "#vlog",
    videoSrc: "assets/xiaohongshu-videos/vlog-collection.mp4",
    poster: "assets/xiaohongshu-videos/vlog-collection-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    liked: true,
    comments: [],
  },
  "note-13.png": {
    title: "vlog⬆️集",
    caption: "#vlog",
    videoSrc: "assets/xiaohongshu-videos/vlog-collection-up.mp4",
    poster: "assets/xiaohongshu-videos/vlog-collection-up-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    liked: true,
    comments: [],
  },
  "note-16.png": {
    title: "普吉岛vlog⬆️",
    caption: "#vlog #普吉岛",
    videoSrc: "assets/xiaohongshu-videos/phuket-vlog-up.mp4",
    poster: "assets/xiaohongshu-videos/phuket-vlog-up-poster.jpg",
    referenceLayout: true,
    hasCoauthor: true,
    liked: true,
    comments: [],
  },
};
const carouselPaginationDotCount = 5;
const xiaohongshuPhotoNoteDetails = {
  "note-02.png": {
    title: "bUrY",
    comments: [],
    images: Array.from({ length: 4 }, (_, index) =>
      `assets/xiaohongshu-notes/note-02-bury-${String(index + 1).padStart(2, "0")}.png`
    ),
    dateTime: "2026-10-31",
    dateLabel: "10月31日 广东",
    hasTranslation: true,
  },
  "note-04.png": {
    title: "🌕",
    comments: [],
    images: Array.from({ length: 18 }, (_, index) =>
      `assets/xiaohongshu-notes/note-02-detail-${String(index + 1).padStart(2, "0")}.png`
    ),
    dateTime: "2026-09-27",
    dateLabel: "9月27日 中国澳门",
    hasTranslation: false,
  },
  "note-07.png": {
    title: "真羡慕你 有一个这么会拍照的____",
    caption: "#不一样的拍照#喜欢将镜头对准每个瞬间",
    comments: [],
    images: Array.from({ length: 3 }, (_, index) =>
      `assets/xiaohongshu-notes/note-07-detail-${String(index + 1).padStart(2, "0")}.png`
    ),
    dateTime: "2026-07-22",
    dateLabel: "7月22日 北京",
    hasTranslation: false,
    mediaAspectRatio: 1,
    compactTitle: true,
  },
  "note-09.png": {
    title: "biubiu～",
    comments: [],
    images: [
      "assets/xiaohongshu-notes/note-09-detail-01.png",
      "assets/xiaohongshu-notes/note-09-detail-02.png",
    ],
    dateTime: "2026-07-14",
    dateLabel: "7月14日 泰国",
    hasTranslation: false,
    mediaAspectRatio: 0.75,
  },
  "note-11.png": {
    title: "🐷✌️🐶✌️",
    caption: "#不是今天拍的",
    comments: [],
    images: ["assets/xiaohongshu-notes/note-11-detail-01.png"],
    dateTime: "2026-07-10",
    dateLabel: "7月10日 泰国",
    hasTranslation: false,
    mediaAspectRatio: 0.75,
    showPagination: false,
  },
  "note-14.png": {
    title: "🐷",
    comments: [],
    images: ["assets/xiaohongshu-notes/note-14-detail-01.png"],
    dateTime: "2026-06-30",
    dateLabel: "6月30日 北京",
    hasTranslation: false,
    mediaAspectRatio: 0.75,
    showPagination: false,
  },
  "note-15.png": {
    title: "😎😎😎🤗🤗🤗",
    caption: "#loong9奥利 #明星不止AB面",
    comments: [],
    images: Array.from({ length: 10 }, (_, index) =>
      `assets/xiaohongshu-notes/note-15-detail-${String(index + 1).padStart(2, "0")}.png`
    ),
    dateTime: "2026-03-28",
    dateLabel: "3月28日 北京",
    hasTranslation: false,
  },
};
let xiaohongshuPhotoDetailImages = [];
let xiaohongshuActivePhotoNote = null;
let xiaohongshuPhotoTitleTranslated = false;
let xiaohongshuPhotoDetailIndex = 0;
let xiaohongshuPhotoSwipeStart = null;
let xiaohongshuNoteRenderPromise = null;
let activeXiaohongshuVideoNote = "note-01.png";
const backToGallery = document.querySelector("#backToGallery");
const keypad = document.querySelector("#keypad");
const passcodeDots = document.querySelector("#passcodeDots");
const unlockError = document.querySelector("#unlockError");
const deleteKey = document.querySelector("#deleteKey");
const cancelButton = document.querySelector("#cancelButton");
const keypadSound = document.querySelector("#keypadSound");
const unlockSuccessSound = document.querySelector("#unlockSuccessSound");
unlockSuccessSound.volume = 0.2;
const statusTimes = document.querySelectorAll(".status-time");
const deviceDates = document.querySelectorAll(".device-date");
const lockTime = document.querySelector("#lockTime");
const weatherTime = document.querySelector("#weatherTime");
const weatherDate = document.querySelector("#weatherDate");
const weatherGreeting = document.querySelector("#weatherGreeting");
const calendarIconWeekday = document.querySelector("#calendarIconWeekday");
const calendarIconDay = document.querySelector("#calendarIconDay");
const calendarMonthTitle = document.querySelector("#calendarMonthTitle");
const calendarWeekdaysElement = document.querySelector("#calendarWeekdays");
const calendarGrid = document.querySelector("#calendarGrid");
const calendarScroll = document.querySelector("#calendarScreen .calendar-scroll");
const calendarSelectedLabel = document.querySelector("#calendarSelectedLabel");
const calendarLunarDate = document.querySelector("#calendarLunarDate");
const calendarEvents = document.querySelector("#calendarEvents");

const unlockCode = "0315";
function getCarouselPaginationDotIndex(imageIndex, imageCount, dotCount = carouselPaginationDotCount) {
  if (imageCount <= 1) return 0;
  return Math.round(imageIndex * (dotCount - 1) / (imageCount - 1));
}

function getCarouselPaginationImageIndex(dotIndex, imageCount, dotCount = carouselPaginationDotCount) {
  if (dotCount <= 1) return 0;
  return Math.round(dotIndex * (imageCount - 1) / (dotCount - 1));
}

const galleryPhotos = Array.from({ length: 90 }, (_, index) => {
  const photoNumber = index + 1;
  const photoName = `photo-${String(photoNumber).padStart(2, "0")}`;
  return {
    src: `assets/gallery/${photoName}.${photoNumber === 1 ? "jpg" : "png"}`,
    thumbnailSrc: `assets/gallery/square/${photoName}.png`,
    alt: `照片${photoNumber}`,
  };
});
const shuyuanAvatar = "assets/shuyuan-avatar.jpg";
const instagramPostDetails = [
  {
    id: "post-01",
    image: "assets/instagram-posts/post-01.jpg",
    images: [
      "assets/instagram-posts/post-01.jpg",
      "assets/instagram-posts/post-01-02.jpg",
      "assets/instagram-posts/post-01-03.jpg",
      "assets/instagram-posts/post-01-04.jpg",
      "assets/instagram-posts/post-01-05.png",
      "assets/instagram-posts/post-01-06.jpg",
    ],
    alt: "Ollie坐在椅子上抱着黑色手提包",
    carouselCount: 6,
    likes: "5.8万",
    comments: "1,697",
    reposts: "4,941",
    shares: "1,945",
    caption: "*dONe*",
    date: "10月21日",
  },
  {
    id: "post-02",
    image: "assets/instagram-posts/post-02-01.jpg",
    images: [
      "assets/instagram-posts/post-02-01.jpg",
      "assets/instagram-posts/post-02-02.jpg",
      "assets/instagram-posts/post-02-03.jpg",
      "assets/instagram-posts/post-02-04.jpg",
      "assets/instagram-posts/post-02-05.jpg",
      "assets/instagram-posts/post-02-06.jpg",
      "assets/instagram-posts/post-02-07.jpg",
      "assets/instagram-posts/post-02-08.jpg",
      "assets/instagram-posts/post-02-09.jpg",
      "assets/instagram-posts/post-02-10.jpg",
      "assets/instagram-posts/post-02-11.jpg",
      "assets/instagram-posts/post-02-12.jpg",
      "assets/instagram-posts/post-02-13.jpg",
    ],
    alt: "Ollie穿着黑色条纹西装",
    carouselCount: 13,
    likes: "5.5万",
    comments: "1,434",
    reposts: "4,582",
    shares: "2,439",
    caption: "🩸 dUh 🩸",
    date: "9月27日",
  },
  {
    id: "post-03",
    image: "assets/instagram-posts/post-03-01.png",
    images: [
      "assets/instagram-posts/post-03-01.png",
      "assets/instagram-posts/post-03-02.jpg",
      "assets/instagram-posts/post-03-03.jpg",
      "assets/instagram-posts/post-03-04.png",
      "assets/instagram-posts/post-03-05.png",
      "assets/instagram-posts/post-03-06.png",
      "assets/instagram-posts/post-03-07.png",
      "assets/instagram-posts/post-03-08.png",
      "assets/instagram-posts/post-03-09.png",
    ],
    alt: "Ollie在蓝色灯光下的舞台演出",
    carouselCount: 9,
    likes: "6.5万",
    comments: "1,629",
    reposts: "6,045",
    shares: "1,866",
    caption: "🌕",
    date: "9月25日",
  },
  {
    id: "post-04",
    image: "assets/instagram-posts/post-04-01.jpg",
    images: [
      "assets/instagram-posts/post-04-01.jpg",
      "assets/instagram-posts/post-04-02.jpg",
      "assets/instagram-posts/post-04-03.png",
      "assets/instagram-posts/post-04-04.png",
      "assets/instagram-posts/post-04-05.png",
      "assets/instagram-posts/post-04-06.png",
      "assets/instagram-posts/post-04-07.png",
      "assets/instagram-posts/post-04-08.png",
      "assets/instagram-posts/post-04-09.png",
      "assets/instagram-posts/post-04-10.png",
      "assets/instagram-posts/post-04-11.png",
      "assets/instagram-posts/post-04-12.png",
      "assets/instagram-posts/post-04-13.png",
      "assets/instagram-posts/post-04-14.png",
      "assets/instagram-posts/post-04-15.png",
      "assets/instagram-posts/post-04-16.png",
      "assets/instagram-posts/post-04-17.png",
      "assets/instagram-posts/post-04-18.png",
      "assets/instagram-posts/post-04-19.png",
      "assets/instagram-posts/post-04-20.png",
    ],
    alt: "Ollie穿着黑色连帽衫",
    carouselCount: 20,
    likes: "9.8万",
    comments: "2.4万",
    reposts: "9,296",
    shares: "3,185",
    caption: "拍了20张发了20张\n#balenciaga",
    date: "9月4日",
  },
  {
    id: "post-05",
    image: "assets/instagram-posts/post-05.jpg",
    alt: "Ollie在室内射击场",
    carouselCount: 1,
    likes: "6.5万",
    comments: "1,251",
    reposts: "5,610",
    shares: "1,204",
    caption: "🎯",
    date: "7月14日",
  },
  {
    id: "post-06",
    image: "assets/instagram-posts/post-06.jpg",
    alt: "Ollie在化妆时看向镜头",
    carouselCount: 1,
    likes: "8万",
    comments: "861",
    reposts: "4,935",
    shares: "1,541",
    caption: "📸",
    date: "6月29日",
  },
  {
    id: "post-07",
    image: "assets/instagram-posts/post-07.jpg",
    alt: "两只手靠近心形灯",
    mediaAspectRatio: 0.99,
    author: "ollie_tianyue和shuyuan7777",
    coauthor: true,
    authorProfileKey: "ollie",
    carouselCount: 1,
    likes: "6.8万",
    comments: "1,699",
    reposts: "5,541",
    shares: "2,382",
    caption: "",
    date: "6月27日",
  },
  {
    id: "shuyuan-post-01",
    profileKey: "shuyuan",
    image: "assets/instagram-posts/shuyuan-post-01.png",
    images: [
      "assets/instagram-posts/shuyuan-post-01.png",
      "assets/instagram-posts/shuyuan-post-01-02.png",
      "assets/instagram-posts/shuyuan-post-01-03.jpg",
      "assets/instagram-posts/shuyuan-post-01-04.png",
      "assets/instagram-posts/shuyuan-post-01-05.jpg",
      "assets/instagram-posts/shuyuan-post-01-06.png",
      "assets/instagram-posts/shuyuan-post-01-07.png",
      "assets/instagram-posts/shuyuan-post-01-08.png",
      "assets/instagram-posts/shuyuan-post-01-09.png",
      "assets/instagram-posts/shuyuan-post-01-10.png",
      "assets/instagram-posts/shuyuan-post-01-11.png",
      "assets/instagram-posts/shuyuan-post-01-12.png",
      "assets/instagram-posts/shuyuan-post-01-13.png",
    ],
    alt: "淑元身穿黑色礼服",
    mediaAspectRatio: 0.75,
    carouselCount: 13,
    likes: "4万",
    comments: "1,508",
    reposts: "3,686",
    shares: "1,084",
    captionAuthor: "shuyuan7777",
    caption: "",
    captionEmojiImage: "assets/instagram-posts/shuyuan-post-01-caption.png",
    date: "11月1日",
  },
  {
    id: "shuyuan-post-02",
    profileKey: "shuyuan",
    image: "assets/instagram-posts/shuyuan-post-02.png",
    alt: "淑元在紫蓝色灯光下的舞台演出",
    mediaAspectRatio: 1.34,
    carouselCount: 1,
    likes: "3.3万",
    comments: "1,804",
    reposts: "2,767",
    shares: "692",
    captionAuthor: "shuyuan7777",
    caption: "🎞️🎤",
    date: "9月25日",
  },
  {
    id: "shuyuan-post-03",
    profileKey: "shuyuan",
    authorProfileKey: "ollie",
    image: "assets/instagram-posts/shuyuan-post-03.jpg",
    alt: "暖光下相握的双手",
    mediaAspectRatio: 0.99,
    author: "ollie_tianyue和shuyuan7777",
    coauthor: true,
    carouselCount: 1,
    likes: "6.8万",
    comments: "1,699",
    reposts: "5,541",
    shares: "2,382",
    captionAuthor: "shuyuan7777",
    caption: "",
    date: "6月27日",
  },
];
const instagramReelWorks = [
  {
    poster: "assets/instagram-reels/reel-01.png",
    video: "assets/instagram-reels/reel-01.mp4",
    author: "shuyuan7777和ollie_tianyue",
    caption: "💜💙#好想跟你表白手势舞 …",
    likes: "9.2万",
    comments: "1,242",
    reposts: "7,780",
    shares: "3,261",
  },
  {
    poster: "assets/instagram-reels/reel-02.png",
    video: "assets/instagram-reels/reel-02.mp4",
    author: "ollie_tianyue和shuyuan7777",
    caption: "👌 …",
    likes: "8万",
    comments: "974",
    reposts: "7,498",
    shares: "3,578",
  },
  {
    poster: "assets/instagram-reels/reel-03.png",
    video: "assets/instagram-reels/reel-03.mp4",
    author: "shuyuan7777和ollie_tianyue",
    caption: "👋 …",
    likes: "7.4万",
    comments: "927",
    reposts: "6,280",
    shares: "2,527",
  },
];
const instagramProfiles = {
  ollie: {
    username: "ollie_tianyue",
    displayName: "Ollie",
    postCount: "7",
    followers: "18万",
    following: "7",
    bio: "#STay",
    avatar: "assets/gallery/photo-88.png",
    followedBy: "shuyuan",
    posts: instagramPostDetails.filter((post) => post.profileKey !== "shuyuan"),
    reels: instagramReelWorks,
  },
  shuyuan: {
    username: "shuyuan7777",
    displayName: "淑元",
    postCount: "6",
    followers: "14万",
    following: "1",
    bio: "",
    avatar: shuyuanAvatar,
    followedBy: "ollie",
    posts: instagramPostDetails.filter((post) => post.profileKey === "shuyuan"),
    reels: instagramReelWorks,
  },
};
const keypadSoundEnabled = new URLSearchParams(window.location.search).get("sound") !== "0";
let instagramProfileKey = "ollie";
let instagramActiveTab = "posts";
let instagramPostImages = [];
let instagramPostImageIndex = 0;
let instagramPostSwipeStart = null;
const beijingTimeFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const beijingDateFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  month: "numeric",
  day: "numeric",
});
const beijingWeekdayFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  weekday: "long",
});
const beijingShortWeekdayFormatter = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  weekday: "short",
});
const beijingCalendarDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const beijingEnglishWeekdayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Shanghai",
  weekday: "short",
});
const chineseCalendarFormatter = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
  timeZone: "Asia/Shanghai",
  month: "long",
  day: "numeric",
});
let enteredCode = "";
let swipeStartY = null;
let viewerSwipeStart = null;
let currentPhotoIndex = 0;
let errorTimer = null;
let activeDraft = null;
let previousEditorValue = "";
let lastUndoValue = "";
let nextNoteNumber = 0;
let notePressTimer = null;
let notePress = null;
let suppressNoteClick = null;
let pendingDeleteNote = null;
let calendarDisplayedYear = 0;
let calendarDisplayedMonth = 0;
let calendarSelectedDateKey = "";
let calendarRenderedTodayKey = "";
let calendarSwipeStart = null;
let suppressCalendarDayClick = false;
const createdNotes = new Map();
const monthNames = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
const calendarWeekdays = ["日", "一", "二", "三", "四", "五", "六"];
const lunarMonthNames = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "腊月"];
const lunarMonthNumbers = new Map([
  ["正月", 1], ["一月", 1], ["二月", 2], ["三月", 3], ["四月", 4],
  ["五月", 5], ["六月", 6], ["七月", 7], ["八月", 8], ["九月", 9],
  ["十月", 10], ["十一月", 11], ["冬月", 11], ["十二月", 12], ["腊月", 12],
]);

function seedNote(dateTime, content) {
  const [year, month, day] = dateTime.split("-");
  const dateLabel = `${year}/${month}/${day}`;
  return {
    id: `seed-${dateTime}`,
    title: `${year}年${month}月${day}日`,
    content,
    preview: content.replace(/\s+/g, " ").trim(),
    dateTime,
    dateLabel,
  };
}

const providedNotes = [
  seedNote("2026-03-03", "今天见到他了，他叫李淑媛，他的眼睛很漂亮。"),
  seedNote("2026-05-20", "今天我和小🐷互关了，嘿嘿~"),
  seedNote("2026-05-21", "今天是521，和淑元儿出去吃饭，他半路堵车骑自行车来的哈哈哈哈哈哈"),
  seedNote("2026-05-28", "今天打耳洞了，有时间带淑元儿也去打一个"),
  seedNote("2026-06-01", "儿童节当然要去游乐园啦！和淑元儿玩去喽！下次有时间去迪士尼嘿嘿！"),
  seedNote("2026-06-08", "迪士尼果然很有趣！就是为什么会下雨!!!"),
  seedNote("2026-06-20", "EDG赢了我就带淑元儿出国旅行！哎呀！好吧~就是想跟淑元儿出去玩！我要开始做计划了嘿嘿！"),
  seedNote("2026-07-01", "出国后面再说！今天先出发——秦皇岛！这么近这么美，周末到河北！哈哈哈哈哈哈先不告诉李淑媛儿去哪玩嘿嘿！"),
  seedNote("2026-07-02", "夜晚的阿那亚教堂好像真的很美 I find a lover for me"),
  seedNote("2026-07-08", "今天不干别的！收走就走的旅行来啦！今天的雨真大啊！"),
  seedNote("2026-07-09", "睡到11点自然醒的感觉真好！"),
  seedNote("2026-07-15", "摩天轮上的你很美\n今天你睁眼了"),
  seedNote("2026-07-16", "今天出海！夕阳是彩色的。我只想时间就停在这一刻，还会有下次的。一定！至于北极，我一定会带你去的！"),
  seedNote("2026-07-19", "哎呦喂！这个李淑媛居然开直播！啊啊啊啊啊我的烟花被Lucky们猜出来了！可恶！李淑媛！我想问你，烟花你喜欢吗？"),
  seedNote("2026-07-20", "今天带小🐷打耳洞！虽然我也很心疼，但是实在是太可爱了！好好好，我本来就是小狗儿！今天还干了一件事，还没决定什么时候送给淑元儿，什么时候合适呢？"),
  seedNote("2026-07-31", "谢谢淑元，谢谢你所有的包容，谢谢你耐心的陪伴，谢谢你每一份毫无保留的真诚，更谢谢你愿意相信我，相信我是方炽，是甄心，是你值得依赖的人。真的好幸运可以遇到你。《入戏》的故事结束了，可我和淑元的故事才刚刚开始。你永远是我的最佳男主角。"),
  seedNote("2026-08-09", "这是我们第一场正式的双人活动.感谢现场的每一份掌声与尖叫，感谢每一位来到现场支持我们、为我们拍照的朋友们，也感谢在线上为我们宣传的你们，大家都辛苦了！"),
  seedNote("2026-08-14", "淑元儿，生日快乐！我的心意，你收到了吗？我想是的！"),
  seedNote("2026-08-30", "同居啦！"),
  seedNote("2026-09-27", "我们会一直一直一直坚定地往前走！"),
  seedNote("2026-10-15", "拔智齿了。麻药过劲儿以后这么痛的吗？啊啊啊啊啊，好痛！"),
  seedNote("2026-10-26", "I don’t need greed I already have it all"),
  seedNote("2026-11-02", "今天的我很幸福！"),
];
const providedNotesById = new Map(providedNotes.map((note) => [note.id, note]));

function getBeijingCalendarParts(date) {
  const parts = beijingCalendarDateFormatter.formatToParts(date);
  return {
    year: Number(parts.find((part) => part.type === "year").value),
    month: Number(parts.find((part) => part.type === "month").value),
    day: Number(parts.find((part) => part.type === "day").value),
  };
}

function makeCalendarDate(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day, 12));
}

function getCalendarDateKey(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseChineseCalendarNumber(value) {
  const normalized = value.replace(/^初/, "");
  if (/^\d+$/.test(normalized)) return Number(normalized);

  const digits = new Map([["零", 0], ["一", 1], ["二", 2], ["三", 3], ["四", 4], ["五", 5], ["六", 6], ["七", 7], ["八", 8], ["九", 9]]);
  if (normalized.startsWith("廿")) return 20 + (digits.get(normalized.slice(1)) || 0);
  if (!normalized.includes("十")) return digits.get(normalized);

  const [tens, ones] = normalized.split("十");
  return (tens ? digits.get(tens) : 1) * 10 + (ones ? digits.get(ones) : 0);
}

function getLunarInfo(date) {
  const parts = chineseCalendarFormatter.formatToParts(date);
  const rawMonth = parts.find((part) => part.type === "month").value;
  const monthLabel = rawMonth.replace(/^闰/, "");
  return {
    monthLabel,
    month: lunarMonthNumbers.get(monthLabel),
    day: parseChineseCalendarNumber(parts.find((part) => part.type === "day").value),
    isLeapMonth: rawMonth.startsWith("闰"),
  };
}

function getLunarDayLabel(day) {
  const digits = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  if (day < 10) return `初${digits[day]}`;
  if (day === 10) return "初十";
  if (day < 20) return `十${digits[day - 10]}`;
  if (day === 20) return "二十";
  if (day < 30) return `廿${digits[day - 20]}`;
  return "三十";
}

function getLunarDateLabel(lunar) {
  const monthName = lunarMonthNames[lunar.month - 1] || lunar.monthLabel;
  return `农历${lunar.isLeapMonth ? "闰" : ""}${monthName}${getLunarDayLabel(lunar.day)}`;
}

function getSolarTermDay(year, constant) {
  const yearInCentury = year % 100;
  return Math.floor(yearInCentury * 0.2422 + constant) - Math.floor(yearInCentury / 4);
}

function getCalendarEvents(date, lunar) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const fixedFestivals = {
    "1-1": "元旦",
    "2-14": "情人节",
    "3-8": "妇女节",
    "3-12": "植树节",
    "3-15": "消费者权益日",
    "4-1": "愚人节",
    "4-22": "世界地球日",
    "5-1": "劳动节",
    "5-4": "青年节",
    "5-12": "护士节",
    "6-1": "儿童节",
    "6-5": "世界环境日",
    "7-1": "建党节",
    "8-1": "建军节",
    "9-10": "教师节",
    "10-1": "国庆节",
    "12-13": "国家公祭日",
    "12-20": "澳门回归纪念日",
    "12-24": "平安夜",
    "12-25": "圣诞节",
  };
  const events = [];
  const fixedFestival = fixedFestivals[`${month}-${day}`];
  if (fixedFestival) events.push(fixedFestival);
  if (month === 8 && day === 14) events.push("小🐷生日");
  if (year === 2026 && month === 12 && day === 8) events.push("同居100天！");
  if (year === 2026 && month === 10 && day === 15) events.push("Lucky100天");

  if (month === 4 && day === getSolarTermDay(year, year >= 2000 ? 4.81 : 5.59)) {
    events.push("清明节");
  }
  if (month === 12 && day === getSolarTermDay(year, 7.18)) {
    events.push("大雪");
  }
  if (month === 12 && day === getSolarTermDay(year, 22.6)) {
    events.push("冬至");
  }

  if (!lunar.isLeapMonth) {
    if (lunar.month === 1 && lunar.day === 1) events.push("春节");
    if (lunar.month === 1 && lunar.day === 15) events.push("元宵节");
    if (lunar.month === 5 && lunar.day === 5) events.push("端午节");
    if (lunar.month === 7 && lunar.day === 7) events.push("七夕");
    if (lunar.month === 8 && lunar.day === 15) events.push("中秋节");
    if (lunar.month === 9 && lunar.day === 9) events.push("重阳节");
    if (lunar.month === 12 && lunar.day === 8) events.push("腊八节");
    if (lunar.month === 12 && lunar.day === 23) events.push("小年");
    if (lunar.month === 12 && lunar.day === 24) events.push("南方小年");
  }

  const tomorrow = new Date(date.getTime() + 24 * 60 * 60 * 1000);
  const tomorrowLunar = getLunarInfo(tomorrow);
  if (!lunar.isLeapMonth && tomorrowLunar.month === 1 && tomorrowLunar.day === 1) {
    events.push("除夕");
  }

  return events;
}

function updateBeijingClock() {
  const now = new Date();
  const time = beijingTimeFormatter.format(now);
  const dateParts = beijingDateFormatter.formatToParts(now);
  const month = dateParts.find((part) => part.type === "month").value;
  const day = dateParts.find((part) => part.type === "day").value;
  const date = `${month}月${day}日 ${beijingWeekdayFormatter.format(now)}`;
  const hour = Number(beijingTimeFormatter.formatToParts(now).find((part) => part.type === "hour").value);
  const calendarDate = getBeijingCalendarParts(now);
  const todayKey = getCalendarDateKey(calendarDate.year, calendarDate.month, calendarDate.day);

  calendarIconWeekday.textContent = beijingEnglishWeekdayFormatter.format(now);
  calendarIconDay.textContent = String(calendarDate.day);

  statusTimes.forEach((element) => {
    element.textContent = time;
  });
  lockTime.textContent = time;
  weatherTime.textContent = time;
  weatherDate.textContent = `${month}月${day}日${beijingShortWeekdayFormatter.format(now)}`;
  weatherGreeting.textContent = hour >= 5 && hour < 12
    ? "早上好"
    : hour === 12
      ? "中午好"
      : hour < 18
        ? "下午好"
        : "晚上好";
  deviceDates.forEach((element) => {
    element.textContent = date;
  });
  updateXiaohongshuCommentTimes(now);

  if (!calendarScreen.classList.contains("is-hidden") && calendarRenderedTodayKey !== todayKey) {
    const monthChanged = calendarDisplayedYear !== calendarDate.year || calendarDisplayedMonth !== calendarDate.month;
    if (monthChanged || calendarSelectedDateKey === calendarRenderedTodayKey) {
      calendarSelectedDateKey = todayKey;
    }
    calendarDisplayedYear = calendarDate.year;
    calendarDisplayedMonth = calendarDate.month;
    calendarRenderedTodayKey = todayKey;
    renderCalendar();
  }
}

updateBeijingClock();
window.setInterval(updateBeijingClock, 1000);

function showScreen(screenToShow) {
  if (!recorderScreen.classList.contains("is-hidden") && screenToShow !== recorderScreen && selectedRecorderRecording) {
    selectedRecorderRecording.audio.pause();
  }

  [lockScreen, passcodeScreen, homeScreen, recorderScreen, weiboScreen, instagramScreen, instagramPostScreen, instagramReelScreen, calendarScreen, tiktokScreen, xiaohongshuScreen, xiaohongshuFollowingScreen, xiaohongshuNoteDetailScreen, xiaohongshuPhotoDetailScreen, weatherScreen, photosScreen, photoViewerScreen, notesScreen, notesDetailScreen, musicScreen, wechatScreen, phoneScreen, messagesScreen, document.querySelector("#messagesChatScreen")].forEach((screen) => {
    if (!screen) return;
    screen.classList.toggle("is-hidden", screen !== screenToShow);
  });
}

function formatRecorderTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "--:--";
  const wholeSeconds = Math.floor(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`;
}

function updateRecorderProgress(recording) {
  const duration = recording.audio.duration;
  const currentTime = Number.isFinite(recording.audio.currentTime) ? recording.audio.currentTime : 0;
  const hasDuration = Number.isFinite(duration) && duration > 0;
  const safeCurrentTime = hasDuration ? Math.min(currentTime, duration) : 0;

  recorderElapsed.textContent = formatRecorderTime(safeCurrentTime);
  recorderRemaining.textContent = hasDuration
    ? `−${formatRecorderTime(Math.max(0, duration - safeCurrentTime))}`
    : "−0:00";
  recorderProgress.max = hasDuration ? String(duration) : "0";
  recorderProgress.value = String(safeCurrentTime);
  recorderProgress.style.setProperty(
    "--recorder-progress",
    `${hasDuration ? (safeCurrentTime / duration) * 100 : 0}%`,
  );
}

function updateRecorderPlayPause(isPlaying) {
  recorderPlayIcon.toggleAttribute("hidden", isPlaying);
  recorderPauseIcon.toggleAttribute("hidden", !isPlaying);
  recorderPlayPause.setAttribute("aria-label", isPlaying ? "暂停" : "播放");
}

function updateRecorderDuration(recording) {
  const durationLabel = recording.row.querySelector(".recorder-item-duration");
  durationLabel.textContent = formatRecorderTime(recording.audio.duration);
  if (selectedRecorderRecording === recording) updateRecorderProgress(recording);
}

function selectRecorderRecording(recordingId) {
  const recording = recorderRecordings.find((item) => item.id === recordingId);
  if (!recording) {
    console.error(`Recording "${recordingId}" was not found.`);
    return;
  }

  if (selectedRecorderRecording && selectedRecorderRecording !== recording) {
    selectedRecorderRecording.audio.pause();
  }
  selectedRecorderRecording = recording;
  recorderRecordings.forEach((item) => {
    item.row.hidden = item === recording;
  });
  recorderPlayerName.textContent = recording.title;
  recorderPlayer.classList.remove("is-hidden");
  recorderPlaybackMessage.textContent = "";
  updateRecorderProgress(recording);
  updateRecorderPlayPause(true);
  recorderPlaybackMessage.textContent = "";
  const playback = recording.audio.play();
  if (playback) {
    playback.catch((error) => {
      if (error.name === "AbortError") return;
      console.error(`Could not play recording "${recording.title}".`, error);
      updateRecorderPlayPause(false);
      recorderPlaybackMessage.textContent = "录音播放失败";
    });
  }
}

function resetRecorderSelection() {
  if (selectedRecorderRecording) selectedRecorderRecording.audio.pause();
  selectedRecorderRecording = null;
  recorderPlayer.classList.add("is-hidden");
  recorderRecordings.forEach((recording) => {
    recording.row.hidden = false;
  });
  recorderPlaybackMessage.textContent = "";
}

function openRecorder() {
  resetRecorderSelection();
  showScreen(recorderScreen);
}

recorderRecordings.forEach((recording) => {
  const { audio } = recording;
  audio.addEventListener("loadedmetadata", () => updateRecorderDuration(recording));
  audio.addEventListener("durationchange", () => updateRecorderDuration(recording));
  audio.addEventListener("timeupdate", () => {
    if (selectedRecorderRecording === recording) updateRecorderProgress(recording);
  });
  audio.addEventListener("play", () => {
    if (selectedRecorderRecording === recording) updateRecorderPlayPause(true);
  });
  audio.addEventListener("pause", () => {
    if (selectedRecorderRecording === recording) updateRecorderPlayPause(false);
  });
  audio.addEventListener("ended", () => {
    if (selectedRecorderRecording === recording) {
      updateRecorderPlayPause(false);
      updateRecorderProgress(recording);
    }
  });
  audio.addEventListener("error", () => {
    console.error(`Could not load recording "${recording.title}".`, audio.error);
    if (selectedRecorderRecording === recording) {
      recorderPlaybackMessage.textContent = "无法加载录音文件";
    }
  });
  updateRecorderDuration(recording);
});

recorderList.addEventListener("click", (event) => {
  const row = event.target.closest("[data-recording-id]");
  if (row) selectRecorderRecording(row.dataset.recordingId);
});

recorderPlayPause.addEventListener("click", () => {
  if (!selectedRecorderRecording) return;

  const { audio } = selectedRecorderRecording;
  if (audio.paused) {
    recorderPlaybackMessage.textContent = "";
    const playback = audio.play();
    if (playback) {
      playback.catch((error) => {
        if (error.name === "AbortError") return;
        console.error(`Could not play recording "${selectedRecorderRecording.title}".`, error);
        recorderPlaybackMessage.textContent = "录音播放失败";
      });
    }
  } else {
    audio.pause();
  }
});

recorderRewind.addEventListener("click", () => {
  if (!selectedRecorderRecording) return;
  const { audio } = selectedRecorderRecording;
  if (Number.isFinite(audio.duration)) audio.currentTime = Math.max(0, audio.currentTime - 15);
});

recorderForward.addEventListener("click", () => {
  if (!selectedRecorderRecording) return;
  const { audio } = selectedRecorderRecording;
  if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(audio.duration, audio.currentTime + 15);
});

recorderProgress.addEventListener("input", () => {
  if (!selectedRecorderRecording) return;
  const { audio } = selectedRecorderRecording;
  const nextTime = Number(recorderProgress.value);
  if (Number.isFinite(audio.duration) && Number.isFinite(nextTime)) audio.currentTime = nextTime;
});

function renderInstagramGrid() {
  const profile = instagramProfiles[instagramProfileKey];
  const postItems = profile[instagramActiveTab];
  const posts = postItems.map((postItem, index) => {
    const isReel = instagramActiveTab === "reels" && typeof postItem !== "number";
    const isPostDetail = typeof postItem !== "number" && !isReel;
    const tile = document.createElement(isReel || isPostDetail ? "button" : "div");
    if (isReel) {
      tile.type = "button";
      tile.className = "instagram-reel-thumbnail";
      tile.dataset.instagramReel = String(index);
      tile.setAttribute("aria-label", `播放短视频 ${index + 1}`);
    } else if (isPostDetail) {
      tile.type = "button";
      tile.dataset.instagramPost = postItem.id;
      tile.setAttribute("aria-label", `查看帖子 ${index + 1}`);
    }

    const image = document.createElement("img");
    image.src = isReel
      ? postItem.poster
      : isPostDetail
        ? postItem.image
        : galleryPhotos[postItem].src;
    image.alt = `${profile.username} ${instagramActiveTab === "reels" ? "短视频" : "帖子"} ${index + 1}`;
    image.loading = "lazy";
    tile.append(image);
    return tile;
  });
  instagramPostGrid.replaceChildren(...posts);
  instagramPostGrid.setAttribute("aria-label", instagramActiveTab === "reels" ? "短视频" : "帖子");
}

function openInstagramReel(reelIndex) {
  const reel = instagramReelWorks[reelIndex];
  if (!reel) {
    console.error(`Instagram reel not found: ${reelIndex}`);
    return;
  }

  instagramReelVideo.pause();
  instagramReelVideo.removeAttribute("src");
  instagramReelVideo.load();
  instagramReelVideo.classList.toggle("is-hidden", !reel.video);
  instagramReelPoster.src = reel.poster;
  instagramReelPoster.classList.remove("is-hidden");
  instagramReelUnavailable.textContent = reel.video ? "" : "视频待补充";
  instagramReelUnavailable.hidden = Boolean(reel.video);
  instagramReelAuthor.textContent = reel.author;
  instagramReelCaption.textContent = reel.caption;
  instagramReelLikes.textContent = reel.likes;
  instagramReelComments.textContent = reel.comments;
  instagramReelReposts.textContent = reel.reposts;
  instagramReelShares.textContent = reel.shares;
  instagramReelVideo.poster = reel.poster;

  if (reel.video) {
    instagramReelVideo.src = reel.video;
  }
  showScreen(instagramReelScreen);

  if (reel.video) {
    const playback = instagramReelVideo.play();
    if (playback) {
      playback.catch((error) => {
        console.error("Could not start Instagram reel playback.", error);
      });
    }
  }
}

function closeInstagramReel() {
  instagramReelVideo.pause();
  instagramReelVideo.removeAttribute("src");
  instagramReelVideo.load();
  showScreen(instagramScreen);
}

function updateInstagramReelVideoDisplay() {
  if (instagramReelVideo.videoWidth > 0 && instagramReelVideo.videoHeight > 0) {
    instagramReelPoster.classList.add("is-hidden");
    instagramReelUnavailable.hidden = true;
    return;
  }

  instagramReelPoster.classList.remove("is-hidden");
  instagramReelUnavailable.textContent = "当前浏览器无法显示视频画面";
  instagramReelUnavailable.hidden = false;
}

instagramReelVideo.addEventListener("loadedmetadata", updateInstagramReelVideoDisplay);
instagramReelVideo.addEventListener("loadeddata", updateInstagramReelVideoDisplay);

instagramReelVideo.addEventListener("error", () => {
  if (!instagramReelVideo.currentSrc) return;
  instagramReelVideo.classList.add("is-hidden");
  instagramReelPoster.classList.remove("is-hidden");
  instagramReelUnavailable.textContent = "此视频格式不受当前浏览器支持";
  instagramReelUnavailable.hidden = false;
});

function openInstagramPost(postId) {
  const post = instagramPostDetails.find((item) => item.id === postId);
  if (!post) {
    console.error(`Instagram post not found: ${postId}`);
    return;
  }

  const postProfile = instagramProfiles[post.authorProfileKey || post.profileKey] || instagramProfiles.ollie;
  const author = post.author || postProfile.username;
  const authorAvatar = document.querySelector("#instagramPostAuthorAvatar");
  const coauthorAvatar = document.querySelector("#instagramPostCoauthorAvatar");
  const authorAvatars = document.querySelector(".instagram-post-author-avatars");
  const counter = document.querySelector("#instagramPostCounter");
  const image = document.querySelector("#instagramPostImage");
  const pagination = document.querySelector("#instagramPostPagination");

  document.querySelector("#instagramPostAuthor").textContent = author;
  authorAvatars.classList.toggle("is-collaborative", Boolean(post.coauthor));
  authorAvatar.src = postProfile.avatar;
  coauthorAvatar.hidden = !post.coauthor;
  coauthorAvatar.alt = post.coauthor ? `${instagramProfiles.shuyuan.displayName}头像` : "";
  instagramPostImages = post.images || [post.image];
  instagramPostImageIndex = 0;
  instagramPostSwipeStart = null;
  instagramPostMedia.classList.toggle("is-swipeable", instagramPostImages.length > 1);
  instagramPostMedia.style.aspectRatio = String(post.mediaAspectRatio || 0.75);
  image.src = instagramPostImages[0];
  image.alt = post.alt;
  counter.textContent = `1/${post.carouselCount}`;
  counter.hidden = !post.images || post.carouselCount <= 1;
  pagination.setAttribute("aria-label", `照片轮播位置，1/${post.carouselCount}`);
  const dotCount = instagramPostImages.length > 1 ? carouselPaginationDotCount : 0;
  pagination.replaceChildren(...Array.from({ length: dotCount }, (_, index) => {
    const dot = document.createElement("span");
    if (index === getCarouselPaginationDotIndex(0, instagramPostImages.length)) dot.classList.add("is-current");
    return dot;
  }));

  document.querySelector("#instagramPostLikes").textContent = post.likes;
  document.querySelector("#instagramPostComments").textContent = post.comments;
  document.querySelector("#instagramPostReposts").textContent = post.reposts;
  document.querySelector("#instagramPostShares").textContent = post.shares;
  document.querySelector("#instagramPostCaptionAuthor").textContent = post.captionAuthor || postProfile.username;
  const caption = document.querySelector("#instagramPostCaption");
  caption.classList.toggle("is-hidden", !post.caption && !post.captionEmojiImage);
  const captionNodes = post.caption.split(/(#[\p{L}\p{N}_]+)/gu).map((part) => {
    if (!part.startsWith("#")) return document.createTextNode(part);
    const hashtag = document.createElement("span");
    hashtag.className = "instagram-post-caption-hashtag";
    hashtag.textContent = part;
    return hashtag;
  });
  if (post.captionEmojiImage) {
    const emoji = document.createElement("img");
    emoji.className = "instagram-post-caption-emoji";
    emoji.src = post.captionEmojiImage;
    emoji.alt = "澳门旗帜表情";
    captionNodes.push(emoji);
  }
  caption.replaceChildren(...captionNodes);
  document.querySelector("#instagramPostDate").textContent = post.date;
  document.querySelector(".instagram-post-scroll").scrollTop = 0;
  showScreen(instagramPostScreen);
}

function navigateInstagramPostImage(direction) {
  const nextIndex = instagramPostImageIndex + direction;
  if (nextIndex < 0 || nextIndex >= instagramPostImages.length) return;

  instagramPostImageIndex = nextIndex;
  document.querySelector("#instagramPostImage").src = instagramPostImages[nextIndex];
  document.querySelector("#instagramPostCounter").textContent = `${nextIndex + 1}/${instagramPostImages.length}`;
  const pagination = document.querySelector("#instagramPostPagination");
  pagination.setAttribute("aria-label", `照片轮播位置，${nextIndex + 1}/${instagramPostImages.length}`);
  const activeDotIndex = getCarouselPaginationDotIndex(nextIndex, instagramPostImages.length);
  pagination.querySelectorAll("span").forEach((dot, index) => {
    dot.classList.toggle("is-current", index === activeDotIndex);
  });
}

function renderInstagramProfile(profileKey) {
  const profile = instagramProfiles[profileKey];
  instagramProfileKey = profileKey;
  instagramActiveTab = "posts";
  instagramScreen.classList.toggle("is-shuyuan-profile", profileKey === "shuyuan");
  instagramProfileTabs.classList.toggle("is-shuyuan-profile", profileKey === "shuyuan");

  document.querySelector("#instagramProfileTitle").textContent = profile.username;
  document.querySelector("#instagramProfileDisplayName").textContent = profile.displayName;
  document.querySelector("#instagramBio").textContent = profile.bio;
  document.querySelector("#instagramBio").hidden = !profile.bio;

  const profileAvatar = instagramAvatarButton.querySelector("img");
  profileAvatar.src = profile.avatar;
  profileAvatar.alt = `${profile.displayName}头像`;
  const viewerAvatar = instagramAvatarViewer.querySelector("img");
  viewerAvatar.src = profile.avatar;
  viewerAvatar.alt = `${profile.displayName}头像大图`;

  const stats = document.querySelectorAll(".instagram-profile-stats strong");
  stats[0].textContent = profile.postCount;
  stats[1].textContent = profile.followers;
  stats[2].textContent = profile.following;

  const followedByProfile = instagramProfiles[profile.followedBy];
  const followedByAvatar = instagramFollowedBy.querySelector("img");
  followedByAvatar.src = followedByProfile.avatar;
  followedByAvatar.alt = `${followedByProfile.displayName}头像`;
  instagramFollowedBy.querySelector("strong").textContent = followedByProfile.username;
  instagramFollowedBy.setAttribute("aria-label", `打开 ${followedByProfile.username} 主页`);

  instagramProfileTabs.querySelector('[aria-label="转发帖子"]').hidden = profileKey === "shuyuan";
  instagramProfileTabs.querySelectorAll("[data-instagram-tab]").forEach((button) => {
    const isSelected = button.dataset.instagramTab === instagramActiveTab;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  renderInstagramGrid();
}

function openInstagram() {
  renderInstagramProfile("ollie");
  showScreen(instagramScreen);
}

function renderPhotoGrid() {
  photoCount.textContent = `${galleryPhotos.length}个项目`;
  photoGrid.replaceChildren();

  galleryPhotos.forEach((photo, index) => {
    const item = document.createElement("button");
    item.className = "photo-grid-item";
    item.type = "button";
    item.dataset.photoIndex = String(index);
    item.setAttribute("aria-label", `查看照片${index + 1}`);

    const image = document.createElement("img");
    image.src = photo.thumbnailSrc;
    image.alt = photo.alt;
    item.append(image);
    photoGrid.append(item);
  });
}

function openPhotos() {
  renderPhotoGrid();
  showScreen(photosScreen);
}

function openWeather() {
  updateBeijingClock();
  showScreen(weatherScreen);
}

function openWeibo() {
  showScreen(weiboScreen);
}

function configureWeiboPostImageGalleries() {
  document.querySelectorAll(".weibo-post-images").forEach((gallery) => {
    const buttons = Array.from(gallery.querySelectorAll(".weibo-post-image"));
    const count = buttons.length;
    const visibleCount = count <= 3 ? count : count <= 5 ? 3 : count <= 8 ? 6 : 9;
    const hiddenCount = count - visibleCount;

    gallery.classList.toggle("weibo-post-images--three-columns", count >= 3);
    buttons.forEach((button, index) => {
      button.hidden = index >= visibleCount;
      button.classList.remove("weibo-post-image--more");
      button.querySelector(".weibo-post-image-more")?.remove();
      button.querySelector(".weibo-post-image-live")?.remove();

      if (button.dataset.liveVideo) {
        button.setAttribute("aria-label", `播放微博实况照片第${index + 1}张`);
        const liveBadge = document.createElement("span");
        liveBadge.className = "weibo-post-image-live";
        liveBadge.setAttribute("aria-hidden", "true");
        liveBadge.textContent = "LIVE";
        button.append(liveBadge);
      }
    });

    if (hiddenCount <= 0) return;

    const overflowButton = buttons[visibleCount - 1];
    overflowButton.classList.add("weibo-post-image--more");
    const overflowType = overflowButton.dataset.liveVideo ? "实况照片" : "图片";
    overflowButton.setAttribute("aria-label", `播放微博${overflowType}第${visibleCount}张，另有${hiddenCount}张`);

    const badge = document.createElement("span");
    badge.className = "weibo-post-image-more";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = `+${hiddenCount}`;
    overflowButton.append(badge);
  });
}

configureWeiboPostImageGalleries();

function renderWeiboAlbum() {
  if (weiboAlbumRendered) return;

  const albumItems = [];
  const posts = Array.from(weiboTabContent.querySelectorAll(".weibo-featured-post"));
  posts.forEach((post, postIndex) => {
    const byline = post.querySelector(".weibo-post-byline p")?.textContent.trim();
    const date = byline?.match(/^(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{2})/);
    if (!date) {
      console.error("Could not parse publication date for a Weibo album post.", byline);
      return;
    }

    const month = Number(date[1]);
    const day = Number(date[2]);
    const hour = Number(date[3]);
    const minute = Number(date[4]);
    if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59) {
      console.error("Invalid publication date for a Weibo album post.", byline);
      return;
    }

    const images = [
      ...post.querySelectorAll(".weibo-post-images .weibo-post-image img"),
      ...post.querySelectorAll(".weibo-repost-card .weibo-comment-photo-button img"),
    ];
    images.forEach((image, imageIndex) => {
      const src = image.getAttribute("src");
      if (!src) {
        console.error("A Weibo album image is missing its source.", byline);
        return;
      }

      albumItems.push({
        src,
        alt: image.alt || "微博图片",
        month,
        day,
        hour,
        minute,
        postIndex,
        imageIndex,
      });
    });
  });

  if (albumItems.length === 0) {
    console.error("No Weibo post images were found for the album.");
    return;
  }

  albumItems.sort((a, b) => (
    b.month - a.month
    || b.day - a.day
    || b.hour - a.hour
    || b.minute - a.minute
    || a.postIndex - b.postIndex
    || a.imageIndex - b.imageIndex
  ));

  const monthGroups = new Map();
  albumItems.forEach((item) => {
    if (!monthGroups.has(item.month)) monthGroups.set(item.month, []);
    monthGroups.get(item.month).push(item);
  });

  weiboAlbumMonths.replaceChildren();
  let albumIndex = 0;
  Array.from(monthGroups.keys()).sort((a, b) => b - a).forEach((month) => {
    const section = document.createElement("section");
    section.className = "weibo-album-month";
    section.setAttribute("aria-label", `${month}月，2026`);

    const label = document.createElement("div");
    label.className = "weibo-album-month-label";
    const monthNumber = document.createElement("span");
    monthNumber.className = "weibo-album-month-number";
    monthNumber.textContent = String(month);
    const monthUnit = document.createElement("span");
    monthUnit.className = "weibo-album-month-unit";
    monthUnit.textContent = "月";
    const year = document.createElement("span");
    year.className = "weibo-album-month-year";
    year.textContent = "2026";
    label.append(monthNumber, monthUnit, year);

    const grid = document.createElement("div");
    grid.className = "weibo-album-grid";
    monthGroups.get(month).forEach((item, index) => {
      const button = document.createElement("button");
      button.className = "weibo-album-image";
      button.type = "button";
      button.setAttribute("aria-label", `${month}月第${index + 1}张图片`);
      button.dataset.albumIndex = String(albumIndex);
      albumIndex += 1;

      const image = document.createElement("img");
      image.src = item.src;
      image.alt = item.alt;
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      button.append(image);
      grid.append(button);
    });

    section.append(label, grid);
    weiboAlbumMonths.append(section);
  });

  weiboAlbumRendered = true;
}

function clearWeiboLivePhotoTimer() {
  if (weiboLivePhotoTimer !== null) {
    window.clearTimeout(weiboLivePhotoTimer);
    weiboLivePhotoTimer = null;
  }
}

function stopWeiboExpandedVideo() {
  clearWeiboLivePhotoTimer();
  weiboExpandedVideo.pause();
  weiboExpandedVideo.removeAttribute("src");
  weiboExpandedVideo.removeAttribute("poster");
  weiboExpandedVideo.load();
  weiboExpandedVideo.classList.add("is-hidden");
}

function showWeiboPostImage(button) {
  const image = button.querySelector("img");
  if (!image) {
    console.error("Could not open the selected Weibo profile image.");
    return false;
  }

  weiboExpandedImage.src = image.src;
  weiboExpandedImage.alt = image.alt;
  weiboExpandedImage.classList.remove("is-hidden");
  const liveVideo = button.dataset.liveVideo;

  if (!liveVideo) {
    stopWeiboExpandedVideo();
    weiboExpandedImage.classList.remove("is-hidden");
    return true;
  }

  stopWeiboExpandedVideo();
  weiboExpandedVideo.poster = image.src;
  weiboExpandedVideo.muted = true;
  weiboExpandedVideo.src = liveVideo;
  weiboExpandedVideo.load();

  const stillImage = image.src;
  weiboLivePhotoTimer = window.setTimeout(() => {
    weiboLivePhotoTimer = null;
    if (
      weiboExpandedVideo.getAttribute("src") !== liveVideo
      || weiboImageViewer.classList.contains("is-hidden")
    ) return;

    weiboExpandedImage.classList.add("is-hidden");
    weiboExpandedVideo.classList.remove("is-hidden");
    const playback = weiboExpandedVideo.play();
    if (playback) {
      playback.catch((error) => {
        if (error.name === "AbortError" || weiboExpandedVideo.getAttribute("src") !== liveVideo) {
          return;
        }

        const livePreview = button.dataset.livePreview;
        const liveDuration = Number(button.dataset.liveDuration);
        if (livePreview && Number.isFinite(liveDuration) && liveDuration > 0) {
          console.warn("Could not play the selected Weibo Live Photo video; showing its animated preview.", error);
          weiboExpandedVideo.classList.add("is-hidden");
          weiboExpandedImage.src = livePreview;
          weiboExpandedImage.classList.remove("is-hidden");
          weiboLivePhotoTimer = window.setTimeout(() => {
            weiboLivePhotoTimer = null;
            if (
              weiboExpandedVideo.getAttribute("src") !== liveVideo
              || weiboImageViewer.classList.contains("is-hidden")
            ) return;

            weiboExpandedImage.src = stillImage;
          }, liveDuration * 1000);
        } else {
          console.error("Could not play the selected Weibo Live Photo.", error);
          weiboExpandedVideo.classList.add("is-hidden");
          weiboExpandedImage.src = stillImage;
          weiboExpandedImage.classList.remove("is-hidden");
        }
      });
    }
  }, 1000);

  return true;
}

weiboExpandedVideo.addEventListener("ended", () => {
  weiboExpandedVideo.pause();
  weiboExpandedVideo.classList.add("is-hidden");
  weiboExpandedImage.classList.remove("is-hidden");
});

function openWeiboImage(button) {
  delete weiboImageViewer.dataset.tapToClose;
  const post = button.closest(".weibo-featured-post");
  currentWeiboPostImages = button.classList.contains("weibo-comment-photo-button")
    ? [button]
    : post
      ? Array.from(post.querySelectorAll(".weibo-post-images .weibo-post-image"))
      : [];
  currentWeiboPostImageIndex = currentWeiboPostImages.indexOf(button);
  if (!showWeiboPostImage(button)) return;
  weiboImageViewer.classList.remove("is-hidden");
}

function openWeiboAlbumImage(button) {
  delete weiboImageViewer.dataset.tapToClose;
  currentWeiboPostImages = Array.from(weiboAlbum.querySelectorAll(".weibo-album-image"));
  currentWeiboPostImageIndex = currentWeiboPostImages.indexOf(button);
  if (!showWeiboPostImage(button)) return;
  weiboImageViewer.classList.remove("is-hidden");
}

function openWeiboCommentPhoto(button) {
  const imageSrc = button.dataset.commentImage;
  if (!imageSrc) {
    console.error("Could not open the selected Weibo comment photo.");
    return;
  }

  stopWeiboExpandedVideo();
  currentWeiboPostImages = [];
  currentWeiboPostImageIndex = -1;
  weiboExpandedImage.src = imageSrc;
  weiboExpandedImage.alt = button.dataset.commentImageAlt || "评论图片";
  weiboExpandedImage.classList.remove("is-hidden");
  weiboImageViewer.dataset.tapToClose = "true";
  weiboImageViewer.classList.remove("is-hidden");
}

function navigateWeiboPostImage(direction) {
  const nextIndex = currentWeiboPostImageIndex + direction;
  if (nextIndex < 0 || nextIndex >= currentWeiboPostImages.length) return;

  const nextButton = currentWeiboPostImages[nextIndex];
  if (!showWeiboPostImage(nextButton)) return;
  currentWeiboPostImageIndex = nextIndex;
}

function closeWeiboImageViewer() {
  weiboImageViewer.classList.add("is-hidden");
  delete weiboImageViewer.dataset.tapToClose;
  stopWeiboExpandedVideo();
  weiboExpandedImage.removeAttribute("src");
  weiboExpandedImage.alt = "";
  weiboExpandedImage.classList.remove("is-hidden");
  currentWeiboPostImages = [];
  currentWeiboPostImageIndex = -1;
  weiboImageSwipeStart = null;
  weiboImageBackdropPress = false;
}

function openTiktok() {
  showScreen(tiktokScreen);
}

function openXiaohongshu() {
  renderXiaohongshuNotes().catch((error) => {
    console.error("Could not load Xiaohongshu note thumbnails.", error);
  });
  showScreen(xiaohongshuScreen);
}

function getXiaohongshuNoteThumbnailSrc(noteFile) {
  return noteFile === "note-07.png"
    ? "assets/xiaohongshu-notes/note-07-cropped.png"
    : `assets/xiaohongshu-notes/${noteFile}`;
}

function renderXiaohongshuNotes() {
  if (xiaohongshuNoteRenderPromise) return xiaohongshuNoteRenderPromise;

  xiaohongshuNoteRenderPromise = Promise.all(xiaohongshuNoteWorks.map((note) => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(note);
    image.onerror = () => reject(new Error(`Could not load note thumbnail: ${note.file}`));
    image.src = getXiaohongshuNoteThumbnailSrc(note.file);
  }))).then((notes) => {
    const columns = [0, 1].map(() => {
      const column = document.createElement("div");
      column.className = "xiaohongshu-note-column";
      return column;
    });

    notes.forEach((note, index) => {
      const columnIndex = index % columns.length;
      const card = document.createElement("article");
      card.className = "xiaohongshu-note-card";
      card.dataset.noteOrder = String(index);
      const isPhotoDetailNote = Boolean(xiaohongshuPhotoNoteDetails[note.file]);
      const image = document.createElement("img");
      image.src = getXiaohongshuNoteThumbnailSrc(note.file);
      image.alt = `笔记缩略图 ${index + 1}`;
      image.loading = "lazy";
      image.decoding = "async";
      if (xiaohongshuVideoNotes[note.file]) {
        const openButton = document.createElement("button");
        openButton.className = "xiaohongshu-note-open";
        openButton.type = "button";
        openButton.setAttribute("aria-label", `播放笔记：${xiaohongshuVideoNotes[note.file].title}`);
        openButton.append(image);
        openButton.addEventListener("click", () => openXiaohongshuNoteDetail(note.file));
        card.append(openButton);
      } else if (isPhotoDetailNote) {
        const openButton = document.createElement("button");
        openButton.className = "xiaohongshu-note-open";
        openButton.type = "button";
        openButton.setAttribute("aria-label", `查看笔记：${xiaohongshuPhotoNoteDetails[note.file].title}`);
        openButton.append(image);
        openButton.addEventListener("click", () => openXiaohongshuPhotoDetail(note.file));
        card.append(openButton);
      } else {
        card.append(image);
      }
      const likeButton = document.createElement("button");
      likeButton.className = "xiaohongshu-note-like";
      likeButton.type = "button";
      likeButton.setAttribute("aria-label", `喜欢笔记 ${index + 1}`);
      likeButton.setAttribute("aria-pressed", "false");
      likeButton.style.setProperty("--like-bottom", `${note.likeBottom}%`);
      likeButton.style.setProperty("--like-left", `${note.likeLeft || 65.3}%`);
      likeButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"></path></svg>';
      likeButton.addEventListener("click", () => {
        const isLiked = likeButton.classList.toggle("is-liked");
        likeButton.setAttribute("aria-pressed", String(isLiked));
        likeButton.setAttribute("aria-label", `${isLiked ? "取消喜欢" : "喜欢"}笔记 ${index + 1}`);
      });
      card.append(likeButton);
      columns[columnIndex].append(card);
    });

    xiaohongshuNoteGrid.replaceChildren(...columns);
  }).catch((error) => {
    xiaohongshuNoteRenderPromise = null;
    throw error;
  });

  return xiaohongshuNoteRenderPromise;
}

function openXiaohongshuNoteDetail(noteFile) {
  const note = xiaohongshuVideoNotes[noteFile];
  if (!note) throw new Error(`Unknown Xiaohongshu video note: ${noteFile}`);
  closeXiaohongshuNoteCommentsDrawer();
  activeXiaohongshuVideoNote = noteFile;
  xiaohongshuNoteDetailScreen.classList.toggle("is-reference-layout", Boolean(note.referenceLayout));
  xiaohongshuNoteDetailScreen.classList.toggle("has-note-caption", Boolean(note.caption));
  xiaohongshuNoteDetailScreen.classList.remove("is-fullscreen");
  xiaohongshuNoteTitle.textContent = note.title;
  xiaohongshuNoteCaption.textContent = note.caption || "";
  xiaohongshuNoteCaption.hidden = !note.caption;
  xiaohongshuNoteDuration.hidden = !note.referenceLayout;
  xiaohongshuNoteDuration.textContent = note.durationLabel || "";
  xiaohongshuNoteCoauthor.hidden = !note.hasCoauthor;
  xiaohongshuNoteVideo.poster = note.poster || "";
  xiaohongshuNoteVideo.setAttribute("aria-label", note.title);
  xiaohongshuNoteVideo.pause();
  if (xiaohongshuNoteVideo.dataset.videoSource !== note.videoSrc) {
    xiaohongshuNoteVideo.dataset.videoSource = note.videoSrc;
    xiaohongshuNoteVideo.src = note.videoSrc;
    xiaohongshuNoteVideo.load();
  } else if (xiaohongshuNoteVideo.readyState > 0) {
    xiaohongshuNoteVideo.currentTime = 0;
  }
  xiaohongshuNoteVideoError.hidden = true;
  xiaohongshuNoteDetailScreen.classList.remove("has-video-error");
  xiaohongshuNoteProgress.max = "100";
  xiaohongshuNoteProgress.value = "0";
  xiaohongshuNoteProgress.style.setProperty("--progress", "0%");
  renderXiaohongshuVideoNoteComments();
  updateXiaohongshuNoteLike();
  showScreen(xiaohongshuNoteDetailScreen);
  xiaohongshuNoteVideo.muted = false;
  xiaohongshuNoteVideo.volume = 1;
  const playback = xiaohongshuNoteVideo.play();
  if (playback) {
    playback.catch((error) => {
      console.error("Could not start Xiaohongshu note video playback.", error);
      if (error.name === "NotSupportedError") showXiaohongshuNoteVideoError();
    });
  }
}

function showXiaohongshuNoteVideoError() {
  xiaohongshuNoteVideoError.hidden = false;
  xiaohongshuNoteDetailScreen.classList.add("has-video-error");
}

function openXiaohongshuPhotoDetail(noteFile) {
  const note = xiaohongshuPhotoNoteDetails[noteFile];
  if (!note) {
    console.error(`Xiaohongshu photo note not found: ${noteFile}`);
    return;
  }

  xiaohongshuActivePhotoNote = note;
  xiaohongshuPhotoDetailImages = note.images;
  xiaohongshuPhotoTitleTranslated = false;
  xiaohongshuPhotoDetailTitle.textContent = note.title;
  xiaohongshuPhotoDetailCaption.textContent = note.caption || "";
  xiaohongshuPhotoDetailCaption.classList.toggle("is-hidden", !note.caption);
  xiaohongshuPhotoDetailAuthor.textContent = xiaohongshuProfileName.textContent;
  xiaohongshuPhotoDetailMedia.style.aspectRatio = String(note.mediaAspectRatio || 1.5);
  toggleXiaohongshuPhotoTranslation.classList.toggle("is-hidden", !note.hasTranslation);
  toggleXiaohongshuPhotoTranslation.textContent = "翻译";
  toggleXiaohongshuPhotoTranslation.setAttribute("aria-label", "翻译笔记标题");
  const date = document.querySelector(".xiaohongshu-photo-detail-info time");
  date.dateTime = note.dateTime;
  date.textContent = note.dateLabel;
  const detailInfo = document.querySelector(".xiaohongshu-photo-detail-info");
  detailInfo.classList.toggle("has-translation", note.hasTranslation);
  detailInfo.classList.toggle("is-compact-title", Boolean(note.compactTitle));
  const dotCount = note.showPagination === false ? 0 : Math.min(carouselPaginationDotCount, note.images.length);
  xiaohongshuPhotoDetailPagination.classList.toggle("is-hidden", dotCount === 0);
  xiaohongshuPhotoDetailPagination.replaceChildren(...Array.from({ length: dotCount }, (_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    const imageIndex = getCarouselPaginationImageIndex(index, xiaohongshuPhotoDetailImages.length, dotCount);
    button.dataset.photoIndex = String(imageIndex);
    button.setAttribute("aria-label", `查看第 ${imageIndex + 1} 张照片`);
    button.setAttribute("aria-current", String(index === 0));
    if (index === 0) button.classList.add("is-current");
    return button;
  }));
  showXiaohongshuPhotoDetailImage(0);
  renderXiaohongshuPhotoComments(note);
  showScreen(xiaohongshuPhotoDetailScreen);
}

function toggleXiaohongshuPhotoTitleTranslation() {
  if (!xiaohongshuActivePhotoNote || !xiaohongshuActivePhotoNote.hasTranslation) return;

  xiaohongshuPhotoTitleTranslated = !xiaohongshuPhotoTitleTranslated;
  xiaohongshuPhotoDetailTitle.textContent = xiaohongshuPhotoTitleTranslated
    ? "埋葬"
    : xiaohongshuActivePhotoNote.title;
  toggleXiaohongshuPhotoTranslation.textContent = xiaohongshuPhotoTitleTranslated ? "查看原文" : "翻译";
  toggleXiaohongshuPhotoTranslation.setAttribute("aria-label", xiaohongshuPhotoTitleTranslated ? "显示原文" : "翻译笔记标题");
}

function showXiaohongshuPhotoDetailImage(index) {
  if (index < 0 || index >= xiaohongshuPhotoDetailImages.length) return;

  xiaohongshuPhotoDetailIndex = index;
  xiaohongshuPhotoDetailImage.src = xiaohongshuPhotoDetailImages[index];
  xiaohongshuPhotoDetailImage.alt = `笔记照片 ${index + 1}`;
  xiaohongshuPhotoDetailPagination.setAttribute("aria-label", `照片轮播位置，${index + 1}/${xiaohongshuPhotoDetailImages.length}`);
  const dots = xiaohongshuPhotoDetailPagination.querySelectorAll("button");
  const activeDotIndex = getCarouselPaginationDotIndex(index, xiaohongshuPhotoDetailImages.length, dots.length);
  dots.forEach((button, dotIndex) => {
    const isCurrent = dotIndex === activeDotIndex;
    button.classList.toggle("is-current", isCurrent);
    button.setAttribute("aria-current", String(isCurrent));
  });
}

function closeXiaohongshuPhotoDetail() {
  xiaohongshuPhotoSwipeStart = null;
  showScreen(xiaohongshuScreen);
}

function navigateXiaohongshuPhotoDetail(direction) {
  showXiaohongshuPhotoDetailImage(xiaohongshuPhotoDetailIndex + direction);
}

function openXiaohongshuPhotoCommentEditor(screen, list, trigger) {
  xiaohongshuActiveCommentList = list;
  xiaohongshuActiveCommentTrigger = trigger;
  screen.append(xiaohongshuPhotoCommentModal);
  xiaohongshuPhotoCommentModal.classList.remove("is-hidden");
  xiaohongshuPhotoCommentInput.replaceChildren();
  xiaohongshuPhotoMentionPicker.classList.add("is-hidden");
  selectShuyuanMention.classList.remove("is-selected");
  sendXiaohongshuPhotoComment.disabled = true;
  xiaohongshuPhotoCommentInput.focus({ preventScroll: true });
}

function closeXiaohongshuPhotoCommentEditor() {
  xiaohongshuPhotoCommentModal.classList.add("is-hidden");
  xiaohongshuActiveCommentTrigger.focus({ preventScroll: true });
}

function createXiaohongshuComment(text) {
  const name = xiaohongshuProfileName.textContent.trim();
  const comment = document.createElement("article");
  comment.className = "xiaohongshu-photo-comment";

  const avatar = document.createElement("div");
  avatar.className = "xiaohongshu-photo-comment-avatar";
  avatar.setAttribute("role", "img");
  avatar.setAttribute("aria-label", `${name}的头像`);

  const content = document.createElement("div");
  content.className = "xiaohongshu-photo-comment-content";

  const authorLine = document.createElement("div");
  authorLine.className = "xiaohongshu-photo-comment-author";
  const author = document.createElement("span");
  author.textContent = name;
  const authorBadge = document.createElement("span");
  authorBadge.textContent = "作者";
  authorBadge.setAttribute("aria-label", "作者");
  authorLine.append(author, authorBadge);

  const body = document.createElement("p");
  appendXiaohongshuCommentText(body, text);

  const footer = document.createElement("div");
  footer.className = "xiaohongshu-photo-comment-footer";
  const timestamp = document.createElement("time");
  timestamp.className = "xiaohongshu-photo-comment-time";
  const reply = document.createElement("span");
  reply.textContent = "回复";
  const like = document.createElement("button");
  like.type = "button";
  like.className = "xiaohongshu-photo-comment-like";
  like.setAttribute("aria-label", "赞评论");
  like.textContent = "♡";
  footer.append(timestamp, reply, like);

  content.append(authorLine, body, footer);
  comment.append(avatar, content);
  return comment;
}

function addXiaohongshuComment(text) {
  const comment = createXiaohongshuComment(text);
  xiaohongshuActiveCommentList.prepend(comment);
  if (xiaohongshuActiveCommentList === xiaohongshuNoteCommentList) {
    xiaohongshuVideoNotes[activeXiaohongshuVideoNote].comments.unshift(text);
  } else if (xiaohongshuActiveCommentList === xiaohongshuPhotoCommentList) {
    xiaohongshuActivePhotoNote.comments.unshift(text);
  }
  updateXiaohongshuCommentTimes(new Date());
}

function renderXiaohongshuPhotoComments(note) {
  xiaohongshuPhotoCommentList.replaceChildren(...note.comments.map(createXiaohongshuComment));
  updateXiaohongshuCommentTimes(new Date());
}

function renderXiaohongshuVideoNoteComments() {
  const comments = xiaohongshuVideoNotes[activeXiaohongshuVideoNote].comments;
  xiaohongshuNoteCommentList.replaceChildren(...comments.map(createXiaohongshuComment));
  updateXiaohongshuCommentTimes(new Date());
}

function updateXiaohongshuNoteLike() {
  const isLiked = xiaohongshuVideoNotes[activeXiaohongshuVideoNote].liked;
  toggleXiaohongshuNoteLike.classList.toggle("is-liked", isLiked);
  toggleXiaohongshuNoteLike.setAttribute("aria-pressed", String(isLiked));
  toggleXiaohongshuNoteLike.setAttribute("aria-label", isLiked ? "取消喜欢" : "喜欢");
}

function getXiaohongshuPhotoCommentDraft() {
  return xiaohongshuPhotoCommentInput.innerText.replace(/\u00a0/g, " ");
}

function appendXiaohongshuCommentText(container, text) {
  const mentionPattern = /@[A-Za-z0-9_\u4e00-\u9fff]+/g;
  let cursor = 0;
  let match = mentionPattern.exec(text);
  while (match) {
    if (match.index > cursor) {
      container.append(document.createTextNode(text.slice(cursor, match.index)));
    }
    const mention = document.createElement("span");
    mention.className = "xiaohongshu-photo-comment-mention";
    mention.textContent = match[0];
    container.append(mention);
    cursor = match.index + match[0].length;
    match = mentionPattern.exec(text);
  }
  if (cursor < text.length) {
    container.append(document.createTextNode(text.slice(cursor)));
  }
}

function updateXiaohongshuPhotoCommentEditor() {
  let draft = getXiaohongshuPhotoCommentDraft();
  if (draft.length > 500) {
    xiaohongshuPhotoCommentInput.replaceChildren();
    appendXiaohongshuCommentText(xiaohongshuPhotoCommentInput, draft.slice(0, 500));
    const range = document.createRange();
    range.selectNodeContents(xiaohongshuPhotoCommentInput);
    range.collapse(false);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    draft = getXiaohongshuPhotoCommentDraft();
  }
  sendXiaohongshuPhotoComment.disabled = !draft.trim();
  if (draft.trim()) {
    xiaohongshuPhotoMentionPicker.classList.add("is-hidden");
  }
  if (!draft.includes("@淑元")) {
    selectShuyuanMention.classList.remove("is-selected");
  }
}

function insertShuyuanMention() {
  const draft = getXiaohongshuPhotoCommentDraft();
  if (draft.includes("@淑元") || draft.length + 4 > 500) return;

  const selection = window.getSelection();
  let range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
  if (!range || !xiaohongshuPhotoCommentInput.contains(range.startContainer)) {
    range = document.createRange();
    range.selectNodeContents(xiaohongshuPhotoCommentInput);
    range.collapse(false);
  }
  range.deleteContents();

  const mention = document.createElement("span");
  mention.className = "xiaohongshu-photo-comment-mention";
  mention.textContent = "@淑元";
  const spacer = document.createTextNode(" ");
  range.insertNode(spacer);
  range.insertNode(mention);
  range.setStartAfter(spacer);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
  selectShuyuanMention.classList.add("is-selected");
  sendXiaohongshuPhotoComment.disabled = false;
  xiaohongshuPhotoCommentInput.focus({ preventScroll: true });
}

function updateXiaohongshuCommentTimes(now) {
  const parts = beijingDateFormatter.formatToParts(now);
  const month = parts.find((part) => part.type === "month").value.padStart(2, "0");
  const day = parts.find((part) => part.type === "day").value.padStart(2, "0");
  const dateValue = beijingCalendarDateFormatter.format(now);
  [xiaohongshuPhotoCommentList, xiaohongshuNoteCommentList].forEach((list) => {
    list.querySelectorAll(".xiaohongshu-photo-comment-time").forEach((time) => {
      time.textContent = `${month}-${day} 北京`;
      time.dateTime = dateValue;
    });
  });
}

function closeXiaohongshuNoteDetail() {
  closeXiaohongshuNoteCommentsDrawer();
  xiaohongshuNoteDetailScreen.classList.remove("is-fullscreen");
  xiaohongshuNoteVideo.pause();
  if (xiaohongshuNoteVideo.readyState > 0) {
    xiaohongshuNoteVideo.currentTime = 0;
  }
  xiaohongshuNoteProgress.value = "0";
  xiaohongshuNoteProgress.style.setProperty("--progress", "0%");
  showScreen(xiaohongshuScreen);
}

function openXiaohongshuNoteCommentsDrawer() {
  xiaohongshuNoteCommentsDrawer.classList.remove("is-hidden");
  openXiaohongshuNoteComments.setAttribute("aria-expanded", "true");
  xiaohongshuNoteCommentList.scrollTop = 0;
}

function closeXiaohongshuNoteCommentsDrawer() {
  xiaohongshuNoteCommentsDrawer.classList.add("is-hidden");
  openXiaohongshuNoteComments.setAttribute("aria-expanded", "false");
}

function enterXiaohongshuNoteFullscreen() {
  xiaohongshuNoteDetailScreen.classList.add("is-fullscreen");
  closeXiaohongshuNoteFullscreen.focus({ preventScroll: true });
}

function exitXiaohongshuNoteFullscreen() {
  xiaohongshuNoteDetailScreen.classList.remove("is-fullscreen");
  openXiaohongshuNoteFullscreen.focus({ preventScroll: true });
}

function updateXiaohongshuNoteProgress() {
  const duration = xiaohongshuNoteVideo.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;

  xiaohongshuNoteProgress.max = String(duration);
  xiaohongshuNoteProgress.value = String(xiaohongshuNoteVideo.currentTime);
  const progress = (xiaohongshuNoteVideo.currentTime / duration) * 100;
  xiaohongshuNoteProgress.style.setProperty("--progress", `${progress}%`);
}

function updateXiaohongshuNoteDuration() {
  const duration = xiaohongshuNoteVideo.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;

  const remainingTime = Math.max(0, duration - xiaohongshuNoteVideo.currentTime);
  const totalSeconds = Math.ceil(remainingTime);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = String(totalMinutes % 60).padStart(2, "0");
  const hours = Math.floor(totalMinutes / 60);
  xiaohongshuNoteDuration.textContent = hours
    ? `${hours}:${minutes}:${seconds}`
    : `${totalMinutes}:${seconds}`;
}

function openXiaohongshuFollowingScreen() {
  showScreen(xiaohongshuFollowingScreen);
}

function renderTiktokVideoGrid() {
  const cards = tiktokVideoWorks.map((work, index) => {
    const card = document.createElement("button");
    card.className = "tiktok-video-card";
    card.type = "button";
    card.setAttribute("aria-label", `播放作品视频 ${index + 1}`);
    card.dataset.videoSrc = `assets/tiktok-videos/${work.file}?v=3`;

    const poster = document.createElement("img");
    poster.src = `assets/tiktok-posters/${work.file.replace(/\.mp4$/i, ".jpg")}`;
    poster.alt = "";
    poster.loading = "lazy";
    poster.decoding = "async";
    card.append(poster);

    return card;
  });

  tiktokVideoGrid.replaceChildren(...cards);
}

function openTiktokImage(button) {
  tiktokExpandedVideo.pause();
  tiktokExpandedVideo.removeAttribute("src");
  tiktokExpandedVideo.load();
  tiktokExpandedVideo.classList.add("is-hidden");
  const image = button.querySelector("img");
  tiktokExpandedImage.src = image.src;
  tiktokExpandedImage.alt = image.alt;
  tiktokExpandedImage.classList.remove("is-hidden");
  tiktokImageViewer.classList.remove("is-hidden");
}

function openTiktokVideo(card) {
  tiktokExpandedImage.classList.add("is-hidden");
  tiktokExpandedVideo.src = card.dataset.videoSrc;
  tiktokExpandedVideo.classList.remove("is-hidden");
  tiktokImageViewer.classList.remove("is-hidden");

  const playback = tiktokExpandedVideo.play();
  if (playback) {
    playback.catch((error) => {
      console.error("Could not start TikTok video playback.", error);
    });
  }
}

function closeTiktokImageViewer() {
  tiktokExpandedVideo.pause();
  tiktokExpandedVideo.removeAttribute("src");
  tiktokExpandedVideo.load();
  tiktokExpandedVideo.classList.add("is-hidden");
  tiktokExpandedImage.classList.remove("is-hidden");
  tiktokImageViewer.classList.add("is-hidden");
}

function renderCalendar() {
  calendarMonthTitle.textContent = `${calendarDisplayedYear}年${calendarDisplayedMonth}月`;
  calendarWeekdaysElement.replaceChildren(...calendarWeekdays.map((weekday) => {
    const label = document.createElement("span");
    label.textContent = weekday;
    return label;
  }));
  calendarGrid.replaceChildren();

  const firstDay = makeCalendarDate(calendarDisplayedYear, calendarDisplayedMonth, 1);
  const lastDay = makeCalendarDate(calendarDisplayedYear, calendarDisplayedMonth + 1, 0);
  const firstVisibleDay = 1 - firstDay.getUTCDay();
  const lastVisibleDay = lastDay.getUTCDate() + 6 - lastDay.getUTCDay();
  const dayCount = lastVisibleDay - firstVisibleDay + 1;
  const today = getBeijingCalendarParts(new Date());
  const todayKey = getCalendarDateKey(today.year, today.month, today.day);

  for (let index = 0; index < dayCount; index += 1) {
    const date = makeCalendarDate(calendarDisplayedYear, calendarDisplayedMonth, firstVisibleDay + index);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const dateKey = getCalendarDateKey(year, month, day);
    const lunar = getLunarInfo(date);
    const events = getCalendarEvents(date, lunar);
    const isCurrentMonth = month === calendarDisplayedMonth && year === calendarDisplayedYear;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.dataset.dateKey = dateKey;
    button.classList.toggle("is-outside-month", !isCurrentMonth);
    button.classList.toggle("is-selected", dateKey === calendarSelectedDateKey);
    button.classList.toggle("is-today", dateKey === todayKey);
    button.classList.toggle("has-festival", events.length > 0);

    const number = document.createElement("span");
    number.className = "calendar-day-number";
    number.textContent = String(day);
    button.append(number);

    const label = document.createElement("span");
    label.className = "calendar-day-label";
    label.textContent = events[0]
      || (lunar.day === 1
        ? `${lunar.isLeapMonth ? "闰" : ""}${lunarMonthNames[lunar.month - 1] || lunar.monthLabel}`
        : getLunarDayLabel(lunar.day));
    button.append(label);
    button.setAttribute("aria-label", `${year}年${month}月${day}日${events.length ? `，${events.join("、")}` : `，${getLunarDateLabel(lunar)}`}`);
    calendarGrid.append(button);
  }

  renderCalendarSelection();
}

function renderCalendarSelection() {
  const [year, month, day] = calendarSelectedDateKey.split("-").map(Number);
  const selectedDate = makeCalendarDate(year, month, day);
  const selectedKey = getCalendarDateKey(year, month, day);
  const today = getBeijingCalendarParts(new Date());
  const todayKey = getCalendarDateKey(today.year, today.month, today.day);
  const lunar = getLunarInfo(selectedDate);
  const events = getCalendarEvents(selectedDate, lunar);
  const selectedParts = beijingDateFormatter.formatToParts(selectedDate);
  const selectedMonth = selectedParts.find((part) => part.type === "month").value;
  const selectedDay = selectedParts.find((part) => part.type === "day").value;
  const selectedWeekday = beijingWeekdayFormatter.format(selectedDate);

  calendarSelectedLabel.textContent = selectedKey === todayKey
    ? "今天"
    : `${selectedMonth}月${selectedDay}日 ${selectedWeekday}`;
  calendarLunarDate.textContent = getLunarDateLabel(lunar);
  calendarEvents.replaceChildren();

  if (!events.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "calendar-empty";
    emptyState.textContent = "暂无日程";
    calendarEvents.append(emptyState);
    return;
  }

  events.forEach((calendarEvent) => {
    const eventCard = document.createElement("div");
    eventCard.className = "calendar-event-card";

    const eventTime = document.createElement("div");
    eventTime.className = "calendar-event-time";
    const eventDot = document.createElement("span");
    eventDot.className = "calendar-event-dot";
    const allDay = document.createElement("span");
    allDay.textContent = "全天";
    eventTime.append(eventDot, allDay);

    const eventTitle = document.createElement("p");
    eventTitle.className = "calendar-event-title";
    eventTitle.textContent = calendarEvent;
    eventCard.append(eventTime, eventTitle);
    calendarEvents.append(eventCard);
  });
}

function shiftCalendarMonth(monthOffset) {
  const nextMonth = makeCalendarDate(calendarDisplayedYear, calendarDisplayedMonth + monthOffset, 1);
  const year = nextMonth.getUTCFullYear();
  const month = nextMonth.getUTCMonth() + 1;
  const selectedDay = Number(calendarSelectedDateKey.split("-")[2]);
  const lastDayOfMonth = makeCalendarDate(year, month + 1, 0).getUTCDate();

  calendarDisplayedYear = year;
  calendarDisplayedMonth = month;
  calendarSelectedDateKey = getCalendarDateKey(year, month, Math.min(selectedDay, lastDayOfMonth));
  renderCalendar();
}

function openCalendar() {
  const today = getBeijingCalendarParts(new Date());
  calendarDisplayedYear = today.year;
  calendarDisplayedMonth = today.month;
  calendarSelectedDateKey = getCalendarDateKey(today.year, today.month, today.day);
  calendarRenderedTodayKey = calendarSelectedDateKey;
  renderCalendar();
  showScreen(calendarScreen);
}

function openNotes() {
  renderNotesList();
  showScreen(notesScreen);
}

function createNoteRow(note) {
  const row = document.createElement("button");
  row.className = "note-row";
  row.type = "button";
  row.dataset.noteId = note.id;

  const title = document.createElement("h3");
  title.textContent = note.title;
  const summary = document.createElement("p");
  const date = document.createElement("time");
  date.dateTime = note.dateTime;
  date.textContent = note.dateLabel;
  const preview = document.createElement("span");
  preview.textContent = note.preview;
  summary.append(date, preview);
  row.append(title, summary);

  return row;
}

function renderNotesList() {
  const notes = [...providedNotes, ...createdNotes.values()]
    .sort((left, right) => right.dateTime.localeCompare(left.dateTime));
  const groups = [];

  notes.forEach((note) => {
    const monthKey = note.dateTime.slice(0, 7);
    let group = groups.find((candidate) => candidate.monthKey === monthKey);
    if (!group) {
      group = { monthKey, notes: [] };
      groups.push(group);
    }
    group.notes.push(note);
  });

  notesContent.replaceChildren();
  groups.forEach((group, index) => {
    const month = Number(group.monthKey.slice(5, 7));
    const headingText = index === 0 ? "最近" : monthNames[month - 1];
    const headingId = `notes-month-${group.monthKey}`;
    const section = document.createElement("section");
    section.className = "notes-group";
    section.setAttribute("aria-labelledby", headingId);

    const heading = document.createElement("h2");
    heading.id = headingId;
    heading.textContent = headingText;
    const card = document.createElement("div");
    card.className = "notes-card";
    group.notes.forEach((note) => card.append(createNoteRow(note)));
    section.append(heading, card);
    notesContent.append(section);
  });
}

function resetEditorHistory() {
  previousEditorValue = "";
  lastUndoValue = "";
  undoNoteEdit.disabled = true;
}

function openNewNote() {
  activeDraft = { id: `note-${Date.now()}-${nextNoteNumber++}`, content: "" };
  noteDetailTitle.textContent = "";
  noteDetailText.textContent = "";
  noteEditor.value = "";
  notesDetailScreen.classList.add("is-editing");
  resetEditorHistory();
  showScreen(notesDetailScreen);
}

function appendCreatedNote(note) {
  createdNotes.set(note.id, note);
  renderNotesList();
}

function showNoteDeleteConfirmation(note) {
  const createdNote = createdNotes.get(note.dataset.noteId);
  if (!createdNote) return;

  pendingDeleteNote = note;
  deleteNoteTitle.textContent = createdNote.title;
  notesDeleteOverlay.classList.remove("is-hidden");
  cancelNoteDelete.focus();
}

function closeNoteDeleteConfirmation() {
  notesDeleteOverlay.classList.add("is-hidden");
  pendingDeleteNote = null;
}

function deletePendingNote() {
  if (!pendingDeleteNote) return;

  createdNotes.delete(pendingDeleteNote.dataset.noteId);
  renderNotesList();
  closeNoteDeleteConfirmation();
}

function saveDraftAndReturn() {
  if (activeDraft) {
    const content = noteEditor.value.trim();
    if (content) {
      const preview = content.replace(/\s+/g, " ").trim();
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const dateLabel = `${year}/${month}/${day}`;
      const note = {
        id: activeDraft.id,
        title: `${year}年${month}月${day}日`,
        content,
        preview,
        dateTime: `${year}-${month}-${day}`,
        dateLabel,
      };
      appendCreatedNote(note);
    }

    activeDraft = null;
  }

  notesDetailScreen.classList.remove("is-editing");
  showScreen(notesScreen);
}

function enableSwipeBack(screen, destination) {
  const indicator = screen.querySelector(".home-indicator");
  let swipeStart = null;

  indicator.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    swipeStart = { y: event.clientY, pointerId: event.pointerId };
    indicator.setPointerCapture(event.pointerId);
  });

  indicator.addEventListener("pointerup", (event) => {
    if (!swipeStart || swipeStart.pointerId !== event.pointerId) return;
    const swipeDistance = swipeStart.y - event.clientY;
    swipeStart = null;

    if (swipeDistance > 40) {
      showScreen(destination);
    }
  });

  indicator.addEventListener("pointercancel", () => {
    swipeStart = null;
  });
}

function openPhoto(index) {
  const photo = galleryPhotos[index];
  if (!photo) {
    console.error(`Photo at index ${index} was not found.`);
    return;
  }

  currentPhotoIndex = index;
  viewerImage.src = photo.src;
  viewerImage.alt = photo.alt;
  viewerThumbnail.src = photo.thumbnailSrc;
  showScreen(photoViewerScreen);
}

function finishPhotoSwipe(event) {
  if (!viewerSwipeStart) return;
  if (viewerSwipeStart.pointerId !== event.pointerId) return;

  const deltaX = event.clientX - viewerSwipeStart.x;
  const deltaY = event.clientY - viewerSwipeStart.y;
  viewerSwipeStart = null;

  if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

  const nextIndex = currentPhotoIndex + (deltaX < 0 ? 1 : -1);
  if (nextIndex >= 0 && nextIndex < galleryPhotos.length) {
    openPhoto(nextIndex);
  }
}

function updatePasscodeDots() {
  const dots = passcodeDots.querySelectorAll("span");
  dots.forEach((dot, index) => {
    dot.classList.toggle("is-filled", index < enteredCode.length);
  });
  passcodeDots.setAttribute("aria-label", `已输入${enteredCode.length}位密码`);
}

function playKeySound() {
  keypadSound.pause();
  keypadSound.currentTime = 0;
  const playback = keypadSound.play();
  if (playback) {
    playback.catch((error) => {
      console.error("Could not play the keypad sound.", error);
    });
  }
}

function playUnlockSuccessSound() {
  unlockSuccessSound.pause();
  unlockSuccessSound.currentTime = 0;
  const playback = unlockSuccessSound.play();
  if (playback) {
    playback.catch((error) => {
      console.error("Could not play the unlock success sound.", error);
    });
  }
}

function resetPasscode() {
  enteredCode = "";
  updatePasscodeDots();
}

function rejectPasscode() {
  passcodeScreen.classList.remove("is-shaking");
  void passcodeScreen.offsetWidth;
  passcodeScreen.classList.add("is-shaking");
  unlockError.textContent = "解锁失败";
  resetPasscode();
  window.clearTimeout(errorTimer);
  errorTimer = window.setTimeout(() => {
    unlockError.textContent = "";
    passcodeScreen.classList.remove("is-shaking");
  }, 1100);
}

function submitDigit(digit) {
  if (keypadSoundEnabled) playKeySound();
  if (enteredCode.length >= 4) return;

  enteredCode += digit;
  updatePasscodeDots();

  if (enteredCode.length === 4) {
    if (enteredCode === unlockCode) {
      window.clearTimeout(errorTimer);
      unlockError.textContent = "";
      if (keypadSoundEnabled) playUnlockSuccessSound();
      showScreen(homeScreen);
    } else {
      rejectPasscode();
    }
  }
}

function openPasscode() {
  resetPasscode();
  unlockError.textContent = "";
  showScreen(passcodeScreen);
}

lockScreen.addEventListener("pointerdown", (event) => {
  swipeStartY = event.clientY;
});

document.addEventListener("pointerup", (event) => {
  if (swipeStartY !== null && swipeStartY - event.clientY > 24) {
    openPasscode();
  }
  swipeStartY = null;
});

lockScreen.addEventListener("pointercancel", () => {
  swipeStartY = null;
});

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-digit]");
  if (button) submitDigit(button.dataset.digit);
});

deleteKey.addEventListener("click", () => {
  enteredCode = enteredCode.slice(0, -1);
  unlockError.textContent = "";
  updatePasscodeDots();
});

cancelButton.addEventListener("click", () => {
  resetPasscode();
  unlockError.textContent = "";
  showScreen(lockScreen);
});

photosApp.addEventListener("click", openPhotos);
recorderApp.addEventListener("click", openRecorder);
musicApp.addEventListener("click", () => showScreen(musicScreen));
phoneApp?.addEventListener("click", () => showScreen(phoneScreen));
document.querySelector(".phone-back")?.addEventListener("click", () => showScreen(homeScreen));
messagesApp?.addEventListener("click", () => showScreen(messagesScreen));
document.querySelector(".messages-back")?.addEventListener("click", () => showScreen(homeScreen));
document.querySelector(".messages-row")?.addEventListener("click", () => showScreen(document.querySelector("#messagesChatScreen")));
document.querySelector(".messages-chat-back")?.addEventListener("click", () => showScreen(messagesScreen));
const messagesChatCompose = document.querySelector(".messages-chat-compose");
const messagesChatInput = document.querySelector(".messages-chat-input");
const messagesChatLog = document.querySelector(".messages-chat-log");
const messagesRowPreview = document.querySelector(".messages-row small");

messagesChatInput?.addEventListener("input", () => {
  messagesChatCompose.classList.toggle("has-text", messagesChatInput.value.trim().length > 0);
});
messagesChatCompose?.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messagesChatInput.value.trim();
  if (!text) return;
  const bubble = document.createElement("div");
  bubble.className = "messages-chat-bubble outgoing";
  bubble.textContent = text;
  messagesChatLog?.appendChild(bubble);
  if (messagesRowPreview) messagesRowPreview.textContent = text;
  messagesChatInput.value = "";
  messagesChatCompose.classList.remove("has-text");
});
wechatApp.addEventListener("click", () => {
  activateWechatView("chats");
  showScreen(wechatScreen);
});
document.querySelectorAll(".wechat-back-button").forEach((button) => {
  button.addEventListener("click", () => showScreen(homeScreen));
});

const activateWechatView = (selectedView) => {
  document.querySelectorAll("[data-wechat-view]").forEach((view) => {
    view.classList.toggle("is-active", view.dataset.wechatView === selectedView);
  });
  wechatScreen.classList.toggle("is-wechat-reference", ["chats", "contacts", "discover", "profile"].includes(selectedView));
};

document.querySelector(".wechat-moments-reference-hotspot")?.addEventListener("click", () => {
  document.querySelectorAll("[data-wechat-view]").forEach((view) => view.classList.toggle("is-active", view.dataset.wechatView === "moments"));
  wechatScreen.classList.add("is-wechat-reference");
  document.querySelector(".wechat-reference-nav")?.classList.add("is-hidden");
  document.querySelector(".wechat-bottom-band")?.classList.add("is-hidden");
});

document.querySelector(".wechat-moments-back")?.addEventListener("click", () => {
  document.querySelectorAll("[data-wechat-view]").forEach((view) => view.classList.toggle("is-active", view.dataset.wechatView === "discover"));
  wechatScreen.classList.add("is-wechat-reference");
  document.querySelector(".wechat-reference-nav")?.classList.remove("is-hidden");
  document.querySelector(".wechat-bottom-band")?.classList.remove("is-hidden");
});
const momentsDetail = document.querySelector(".wechat-moments-detail");
document.querySelectorAll(".wechat-moments-top-grid, .wechat-moments-next").forEach((control) => {
  control.addEventListener("click", () => {
    momentsDetail?.classList.add("is-active");
    momentsDetail?.setAttribute("aria-hidden", "false");
  });
});
document.querySelector(".wechat-moments-detail-back")?.addEventListener("click", () => {
  momentsDetail?.classList.remove("is-active");
  momentsDetail?.setAttribute("aria-hidden", "true");
});

document.querySelectorAll("[data-reference-tab]").forEach((tab) => {
  tab.addEventListener("click", () => activateWechatView(tab.dataset.referenceTab));
});
document.querySelectorAll(".wechat-reference-nav [data-reference-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".wechat-reference-nav [data-reference-tab]").forEach((item) => item.classList.toggle("is-active", item === tab));
  });
});
const conversationMessages = [
  { side: "incoming", text: "好无聊好无聊好无聊~" },
  { side: "incoming", sticker: "assets/wechat/sticker-mask.png", stickerOnly: true },
  { side: "outgoing", text: "哈哈哈哈哈哈" },
  { side: "incoming", text: "不知道干点啥好" },
  { side: "outgoing", text: "陪你打王者好不好" },
  { side: "incoming", text: "我要睡觉！" },
  { side: "outgoing", text: "睡吧" },
  { side: "incoming", text: "吃晕碳了，刚刚没睡着！" },
  { side: "incoming", text: "这下一定能睡着！" },
  { side: "incoming", sticker: "assets/wechat/sticker-dog.png", stickerOnly: true },
  { side: "outgoing", text: "还没起？" },
  { side: "incoming", text: "刚醒嘿嘿嘿" },
  { side: "incoming", sticker: "assets/wechat/sticker-jerry.png", stickerOnly: true },
  { side: "outgoing", text: "OK" },
  { side: "incoming", text: "你在干什么" },
  { side: "outgoing", text: "刚化完妆" },
  { side: "incoming", text: "我看看我看看", suffixEmoji: "assets/wechat/emoji-no-background.png" },
  { side: "outgoing", sticker: "assets/wechat/chat-video-cover-full.png", stickerOnly: true, isVideo: true }
];
let visibleConversationCount = 0;
const conversationPage = document.querySelector(".wechat-conversation-page");
const conversationMessagesElement = document.querySelector(".wechat-conversation-messages");

function renderConversationMessages() {
  conversationMessagesElement.innerHTML = conversationMessages.slice(0, visibleConversationCount).map((message) => `
    <div class="wechat-conversation-message ${message.side}${message.stickerOnly ? " sticker-only" : ""}">
      ${message.side === "incoming" ? `
        <img class="wechat-conversation-avatar" src="assets/wechat/f324ca8aa8c8ee8f33b2977f92df43c3.jpg" alt="">
        ${message.stickerOnly ? (message.stickerCrop ? `<span class="wechat-conversation-crop ${message.stickerCrop}" aria-label="表情包"></span>` : `<img class="wechat-conversation-sticker ${message.isVideo ? "video-cover" : ""}" src="${message.sticker}" alt="${message.isVideo ? "聊天视频" : "表情包"}">`) : `<span>${message.text}${message.suffixEmoji ? `<img class="wechat-suffix-emoji" src="${message.suffixEmoji}" alt="emoji">` : ""}</span>`}
      ` : `
        ${message.text ? `<span>${message.text}</span>` : ""}
        ${message.stickerOnly && message.sticker && message.isVideo ? `<img class="wechat-conversation-sticker video-cover" src="${message.sticker}" alt="聊天视频">` : ""}
        <img class="wechat-conversation-avatar" src="assets/wechat/2702fbdd6557bc67d57deb97a2b61df9.jpg" alt="">
      `}
    </div>
  `).join("");
  conversationMessagesElement.scrollTop = conversationMessagesElement.scrollHeight;
}

function openConversation() {
  visibleConversationCount = 1;
  activateWechatView("conversation");
  renderConversationMessages();
  document.querySelector(".wechat-reference-nav")?.classList.add("is-hidden");
}

document.querySelector(".wechat-chat-row-custom")?.addEventListener("click", openConversation);
document.querySelector(".wechat-conversation-back")?.addEventListener("click", () => {
  document.querySelector(".wechat-reference-nav")?.classList.remove("is-hidden");
  activateWechatView("chats");
});
document.querySelector(".wechat-conversation-back-bubble")?.addEventListener("click", () => {
  document.querySelector(".wechat-reference-nav")?.classList.remove("is-hidden");
  activateWechatView("chats");
});
conversationPage?.addEventListener("click", (event) => {
  if (event.target.closest("button, input, form")) return;
  if (visibleConversationCount < conversationMessages.length) {
    visibleConversationCount += 1;
    renderConversationMessages();
  }
});
conversationMessagesElement?.addEventListener("wheel", (event) => {
  event.stopPropagation();
});
conversationMessagesElement?.addEventListener("touchmove", (event) => {
  event.stopPropagation();
});
conversationPage?.addEventListener("keydown", (event) => {
  if (event.target.closest("input, form")) return;
  if ((event.key === "Enter" || event.key === " ") && visibleConversationCount < conversationMessages.length) {
    event.preventDefault();
    visibleConversationCount += 1;
    renderConversationMessages();
  }
});
const conversationToolbar = document.querySelector(".wechat-conversation-toolbar");
const conversationInput = document.querySelector(".wechat-conversation-input");

conversationInput?.addEventListener("input", () => {
  conversationToolbar.classList.toggle("has-text", conversationInput.value.trim().length > 0);
});
conversationToolbar?.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = conversationInput.value.trim();
  if (!text) return;
  const message = document.createElement("div");
  message.className = "wechat-conversation-message outgoing";
  message.innerHTML = `<span></span><img src="assets/wechat/2702fbdd6557bc67d57deb97a2b61df9.jpg" alt="">`;
  message.querySelector("span").textContent = text;
  conversationMessagesElement.appendChild(message);
  conversationInput.value = "";
  conversationToolbar.classList.remove("has-text");

  const specialNames = ["淑元", "李淑元", "远远大王", "猪元儿", "猪元", "李猪元", "淑元儿", "李淑元儿"];
  const replyTexts = [];
  if (text === "我爱你") {
    replyTexts.push("我也爱你");
  } else if (text === "元元大王") {
    replyTexts.push("跃跃小王");
  } else if (text === "我想你" || text === "我很想你") {
    replyTexts.push("我也是", "我在家里等你");
  } else if (specialNames.includes(text)) {
    replyTexts.push("我在");
  } else {
    replyTexts.push("好~");
  }

  replyTexts.forEach((replyText) => {
    const reply = document.createElement("div");
    reply.className = "wechat-conversation-message incoming";
    reply.innerHTML = `<img src="assets/wechat/f324ca8aa8c8ee8f33b2977f92df43c3.jpg" alt=""><span></span>`;
    reply.querySelector("span").textContent = replyText;
    conversationMessagesElement.appendChild(reply);
  });
  conversationMessagesElement.scrollTop = conversationMessagesElement.scrollHeight;
});
const musicTracks = [...document.querySelectorAll(".music-track")];
const musicPlayer = new Audio();
let currentMusicIndex = -1;

const playMusicTrack = (index, forcePlay = false) => {
  if (index < 0 || index >= musicTracks.length) return;

  const trackChanged = currentMusicIndex !== index;
  if (trackChanged) {
    currentMusicIndex = index;
    musicPlayer.src = `assets/music/${String(index + 1).padStart(2, "0")}.mp3`;
  }

  musicTracks.forEach((item, trackIndex) => item.classList.toggle("is-current", trackIndex === index));
  if (!forcePlay && !trackChanged && !musicPlayer.paused) {
    musicPlayer.pause();
  } else {
    musicPlayer.play().catch(() => {});
  }
};

musicTracks.forEach((track, index) => {
  track.addEventListener("click", () => playMusicTrack(index));
});

musicPlayer.addEventListener("ended", () => {
  const nextIndex = currentMusicIndex + 1;
  if (nextIndex < musicTracks.length) playMusicTrack(nextIndex);
});

document.querySelector(".music-play-all").addEventListener("click", () => playMusicTrack(0, true));
backFromMusic.addEventListener("click", () => {
  showScreen(homeScreen);
});
backFromRecorder.addEventListener("click", () => {
  showScreen(homeScreen);
});
weiboApp.addEventListener("click", openWeibo);
instagramApp.addEventListener("click", openInstagram);
calendarApp.addEventListener("click", openCalendar);
tiktokApp.addEventListener("click", openTiktok);
xiaohongshuApp.addEventListener("click", openXiaohongshu);
backFromXiaohongshu.addEventListener("click", () => {
  showScreen(homeScreen);
});
xiaohongshuFollowingLink.addEventListener("click", openXiaohongshuFollowingScreen);
backFromXiaohongshuFollowing.addEventListener("click", () => {
  showScreen(xiaohongshuScreen);
});
backFromXiaohongshuNote.addEventListener("click", closeXiaohongshuNoteDetail);
toggleXiaohongshuNoteVideo.addEventListener("click", () => {
  if (xiaohongshuNoteVideo.paused) {
    const playback = xiaohongshuNoteVideo.play();
    if (playback) {
      playback.catch((error) => {
        console.error("Could not start Xiaohongshu note video playback.", error);
        if (error.name === "NotSupportedError") showXiaohongshuNoteVideoError();
      });
    }
  } else {
    xiaohongshuNoteVideo.pause();
  }
});
xiaohongshuNoteDetailScreen.addEventListener("click", (event) => {
  if (event.target.closest("button, input, .xiaohongshu-note-comments-drawer, .xiaohongshu-note-comment-modal")) return;
  toggleXiaohongshuNoteVideo.click();
});
xiaohongshuNoteVideo.addEventListener("play", () => {
  xiaohongshuNoteDetailScreen.classList.add("is-playing");
  toggleXiaohongshuNoteVideo.setAttribute("aria-label", "暂停视频");
});
xiaohongshuNoteVideo.addEventListener("pause", () => {
  xiaohongshuNoteDetailScreen.classList.remove("is-playing");
  toggleXiaohongshuNoteVideo.setAttribute("aria-label", "播放视频");
});
xiaohongshuNoteVideo.addEventListener("loadedmetadata", () => {
  updateXiaohongshuNoteProgress();
  updateXiaohongshuNoteDuration();
});
xiaohongshuNoteVideo.addEventListener("timeupdate", () => {
  if (!xiaohongshuNoteProgress.matches(":active")) updateXiaohongshuNoteProgress();
  updateXiaohongshuNoteDuration();
});
xiaohongshuNoteVideo.addEventListener("error", () => {
  showXiaohongshuNoteVideoError();
  console.error("Could not load Xiaohongshu note video.", xiaohongshuNoteVideo.error);
});
xiaohongshuNoteProgress.addEventListener("input", () => {
  const duration = xiaohongshuNoteVideo.duration;
  if (Number.isFinite(duration) && duration > 0) {
    xiaohongshuNoteVideo.currentTime = Number(xiaohongshuNoteProgress.value);
    const progress = (xiaohongshuNoteVideo.currentTime / duration) * 100;
    xiaohongshuNoteProgress.style.setProperty("--progress", `${progress}%`);
    updateXiaohongshuNoteDuration();
  }
});
backFromXiaohongshuPhoto.addEventListener("click", closeXiaohongshuPhotoDetail);
toggleXiaohongshuPhotoTranslation.addEventListener("click", toggleXiaohongshuPhotoTitleTranslation);
toggleXiaohongshuPhotoLike.addEventListener("click", () => {
  const isLiked = toggleXiaohongshuPhotoLike.classList.toggle("is-liked");
  toggleXiaohongshuPhotoLike.setAttribute("aria-pressed", String(isLiked));
  toggleXiaohongshuPhotoLike.setAttribute("aria-label", isLiked ? "取消喜欢" : "喜欢");
});
toggleXiaohongshuNoteLike.addEventListener("click", () => {
  xiaohongshuVideoNotes[activeXiaohongshuVideoNote].liked = !xiaohongshuVideoNotes[activeXiaohongshuVideoNote].liked;
  updateXiaohongshuNoteLike();
});
openXiaohongshuNoteComments.addEventListener("click", openXiaohongshuNoteCommentsDrawer);
closeXiaohongshuNoteComments.addEventListener("click", closeXiaohongshuNoteCommentsDrawer);
closeXiaohongshuNoteCommentsBackdrop.addEventListener("click", closeXiaohongshuNoteCommentsDrawer);
openXiaohongshuNoteFullscreen.addEventListener("click", enterXiaohongshuNoteFullscreen);
closeXiaohongshuNoteFullscreen.addEventListener("click", exitXiaohongshuNoteFullscreen);
openXiaohongshuPhotoComment.addEventListener("click", () => {
  openXiaohongshuPhotoCommentEditor(xiaohongshuPhotoDetailScreen, xiaohongshuPhotoCommentList, openXiaohongshuPhotoComment);
});
openXiaohongshuNoteComment.addEventListener("click", () => {
  openXiaohongshuPhotoCommentEditor(xiaohongshuNoteDetailScreen, xiaohongshuNoteCommentList, openXiaohongshuNoteComment);
});
openXiaohongshuNoteDrawerComment.addEventListener("click", () => {
  openXiaohongshuPhotoCommentEditor(xiaohongshuNoteDetailScreen, xiaohongshuNoteCommentList, openXiaohongshuNoteDrawerComment);
});
closeXiaohongshuPhotoComment.addEventListener("click", closeXiaohongshuPhotoCommentEditor);
toggleXiaohongshuPhotoMentionPicker.addEventListener("mousedown", (event) => event.preventDefault());
toggleXiaohongshuPhotoMentionPicker.addEventListener("click", () => {
  xiaohongshuPhotoMentionPicker.classList.toggle("is-hidden");
});
selectShuyuanMention.addEventListener("mousedown", (event) => event.preventDefault());
selectShuyuanMention.addEventListener("click", insertShuyuanMention);
xiaohongshuPhotoCommentInput.addEventListener("input", updateXiaohongshuPhotoCommentEditor);
xiaohongshuPhotoCommentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = getXiaohongshuPhotoCommentDraft().trim();
  if (!text) return;
  addXiaohongshuComment(text);
  closeXiaohongshuPhotoCommentEditor();
});
xiaohongshuPhotoDetailPagination.addEventListener("click", (event) => {
  const dot = event.target.closest("button");
  if (!dot) return;
  const index = Number(dot.dataset.photoIndex);
  showXiaohongshuPhotoDetailImage(index);
});
xiaohongshuPhotoDetailMedia.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  xiaohongshuPhotoSwipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  xiaohongshuPhotoDetailMedia.setPointerCapture(event.pointerId);
});
xiaohongshuPhotoDetailMedia.addEventListener("pointerup", (event) => {
  if (!xiaohongshuPhotoSwipeStart || xiaohongshuPhotoSwipeStart.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - xiaohongshuPhotoSwipeStart.x;
  const deltaY = event.clientY - xiaohongshuPhotoSwipeStart.y;
  xiaohongshuPhotoSwipeStart = null;
  if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
  navigateXiaohongshuPhotoDetail(deltaX < 0 ? 1 : -1);
});
xiaohongshuPhotoDetailMedia.addEventListener("pointercancel", () => {
  xiaohongshuPhotoSwipeStart = null;
});
xiaohongshuAvatarButton.addEventListener("click", () => {
  xiaohongshuAvatarViewer.classList.remove("is-hidden");
});
closeXiaohongshuAvatarButton.addEventListener("click", () => {
  xiaohongshuAvatarViewer.classList.add("is-hidden");
});
xiaohongshuAvatarViewer.addEventListener("click", (event) => {
  if (event.target === xiaohongshuAvatarViewer) {
    xiaohongshuAvatarViewer.classList.add("is-hidden");
  }
});
weatherApp.addEventListener("click", openWeather);
notesApp.addEventListener("click", openNotes);
newNoteButton.addEventListener("click", openNewNote);

renderTiktokVideoGrid();

backFromInstagram.addEventListener("click", () => {
  if (instagramProfileKey === "shuyuan") {
    renderInstagramProfile("ollie");
    return;
  }
  showScreen(homeScreen);
});

instagramFollowedBy.addEventListener("click", () => {
  renderInstagramProfile(instagramProfiles[instagramProfileKey].followedBy);
});

instagramProfileTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-instagram-tab]");
  if (!button) return;

  instagramActiveTab = button.dataset.instagramTab;
  instagramProfileTabs.querySelectorAll("[data-instagram-tab]").forEach((tab) => {
    const isSelected = tab === button;
    tab.classList.toggle("is-selected", isSelected);
    tab.setAttribute("aria-pressed", String(isSelected));
  });
  renderInstagramGrid();
});

instagramPostGrid.addEventListener("click", (event) => {
  const reelTile = event.target.closest("button[data-instagram-reel]");
  if (reelTile) {
    openInstagramReel(Number(reelTile.dataset.instagramReel));
    return;
  }

  const tile = event.target.closest("button[data-instagram-post]");
  if (!tile) return;
  openInstagramPost(tile.dataset.instagramPost);
});

instagramPostMedia.addEventListener("pointerdown", (event) => {
  if (instagramPostImages.length <= 1 || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  instagramPostSwipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  instagramPostMedia.setPointerCapture(event.pointerId);
});

instagramPostMedia.addEventListener("pointerup", (event) => {
  if (!instagramPostSwipeStart || instagramPostSwipeStart.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - instagramPostSwipeStart.x;
  const deltaY = event.clientY - instagramPostSwipeStart.y;
  instagramPostSwipeStart = null;
  if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
  navigateInstagramPostImage(deltaX < 0 ? 1 : -1);
});

instagramPostMedia.addEventListener("pointercancel", () => {
  instagramPostSwipeStart = null;
});

backFromInstagramReel.addEventListener("click", closeInstagramReel);

backFromInstagramPost.addEventListener("click", () => {
  showScreen(instagramScreen);
});

instagramAvatarButton.addEventListener("click", () => {
  instagramAvatarViewer.classList.remove("is-hidden");
});

instagramAvatarViewer.addEventListener("click", (event) => {
  if (event.target === instagramAvatarViewer) {
    instagramAvatarViewer.classList.add("is-hidden");
  }
});

backFromTiktok.addEventListener("click", () => {
  showScreen(homeScreen);
});

backFromWeibo.addEventListener("click", () => {
  showScreen(homeScreen);
});

weiboProfileTabs.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-weibo-tab]");
  if (!tab) return;

  weiboProfileTabs.querySelectorAll("[data-weibo-tab]").forEach((button) => {
    const isSelected = button === tab;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  weiboTabContent.querySelectorAll(".weibo-featured-post").forEach((post) => {
    post.hidden = tab.dataset.weiboTab === "相册";
  });
  const isAlbumSelected = tab.dataset.weiboTab === "相册";
  weiboAlbum.hidden = !isAlbumSelected;
  if (isAlbumSelected) renderWeiboAlbum();
});

weiboTabContent.addEventListener("click", (event) => {
  const albumImageButton = event.target.closest(".weibo-album-image");
  if (albumImageButton) {
    openWeiboAlbumImage(albumImageButton);
    return;
  }

  const commentImageButton = event.target.closest(".weibo-comment-view-photo");
  if (commentImageButton) {
    openWeiboCommentPhoto(commentImageButton);
    return;
  }

  const commentToggleButton = event.target.closest(".weibo-comment-toggle");
  if (commentToggleButton) {
    const post = commentToggleButton.closest(".weibo-featured-post");
    const comment = post?.querySelector(".weibo-post-comment");
    if (!post || !comment) {
      console.error("Could not display the selected Weibo comment.");
      return;
    }

    const isExpanded = commentToggleButton.getAttribute("aria-expanded") === "true";
    comment.hidden = isExpanded;
    commentToggleButton.setAttribute("aria-expanded", String(!isExpanded));
    return;
  }

  const copyToggleButton = event.target.closest(".weibo-post-copy-toggle");
  if (copyToggleButton) {
    const copy = copyToggleButton.closest(".weibo-post-copy");
    const preview = copy?.querySelector(".weibo-post-copy-preview");
    const full = copy?.querySelector(".weibo-post-copy-full");
    if (!copy || !preview || !full) {
      console.error("Could not toggle the selected Weibo post copy.");
      return;
    }

    const isExpanded = copyToggleButton.getAttribute("aria-expanded") === "true";
    preview.hidden = !isExpanded;
    full.hidden = isExpanded;
    copyToggleButton.setAttribute("aria-expanded", String(!isExpanded));
    copyToggleButton.textContent = isExpanded ? "全文" : "收起";
    return;
  }

  const imageButton = event.target.closest(".weibo-post-image");
  if (imageButton) openWeiboImage(imageButton);

  const commentPhotoButton = event.target.closest(".weibo-comment-photo-button");
  if (commentPhotoButton) openWeiboImage(commentPhotoButton);
});

weiboCoverButton.addEventListener("click", () => {
  openWeiboImage(weiboCoverButton);
});

weiboAvatarButton.addEventListener("click", () => {
  openWeiboImage(weiboAvatarButton);
});

closeWeiboImageViewerButton.addEventListener("click", closeWeiboImageViewer);
weiboImageViewer.addEventListener("click", (event) => {
  const shouldClose = weiboImageViewer.dataset.tapToClose === "true"
    || (event.target === weiboImageViewer && weiboImageBackdropPress);
  weiboImageBackdropPress = false;
  if (shouldClose) closeWeiboImageViewer();
});

weiboImageViewer.addEventListener("pointerdown", (event) => {
  weiboImageBackdropPress = event.target === weiboImageViewer;
  if (
    currentWeiboPostImageIndex < 0
    || !event.isPrimary
    || (event.target !== weiboExpandedImage && event.target !== weiboExpandedVideo)
    || (event.pointerType === "mouse" && event.button !== 0)
  ) return;

  weiboImageSwipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  if (event.target === weiboExpandedImage) {
    weiboImageViewer.setPointerCapture(event.pointerId);
  }
});

weiboImageViewer.addEventListener("pointerup", (event) => {
  if (!weiboImageSwipeStart || weiboImageSwipeStart.pointerId !== event.pointerId) return;

  const deltaX = event.clientX - weiboImageSwipeStart.x;
  const deltaY = event.clientY - weiboImageSwipeStart.y;
  weiboImageSwipeStart = null;
  if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

  navigateWeiboPostImage(deltaX < 0 ? 1 : -1);
});

weiboImageViewer.addEventListener("pointercancel", () => {
  weiboImageSwipeStart = null;
});

tiktokCoverButton.addEventListener("click", () => {
  openTiktokImage(tiktokCoverButton);
});

tiktokAvatarButton.addEventListener("click", () => {
  openTiktokImage(tiktokAvatarButton);
});

closeTiktokImageViewerButton.addEventListener("click", closeTiktokImageViewer);
tiktokImageViewer.addEventListener("click", (event) => {
  if (event.target === tiktokImageViewer) closeTiktokImageViewer();
});

tiktokVideoGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".tiktok-video-card");
  if (card) openTiktokVideo(card);
});

calendarGrid.addEventListener("click", (event) => {
  if (suppressCalendarDayClick) {
    suppressCalendarDayClick = false;
    event.preventDefault();
    return;
  }

  const dayButton = event.target.closest("button[data-date-key]");
  if (!dayButton) return;
  calendarSelectedDateKey = dayButton.dataset.dateKey;
  const [year, month] = calendarSelectedDateKey.split("-").map(Number);
  calendarDisplayedYear = year;
  calendarDisplayedMonth = month;
  renderCalendar();
});

calendarGrid.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  calendarSwipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
});

calendarScroll.addEventListener("pointerup", (event) => {
  if (!calendarSwipeStart || calendarSwipeStart.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - calendarSwipeStart.x;
  const deltaY = event.clientY - calendarSwipeStart.y;
  calendarSwipeStart = null;

  if (Math.abs(deltaY) < 55 || Math.abs(deltaY) <= Math.abs(deltaX) * 1.2) return;
  suppressCalendarDayClick = true;
  shiftCalendarMonth(deltaY < 0 ? 1 : -1);
  window.setTimeout(() => {
    suppressCalendarDayClick = false;
  }, 0);
});

calendarScroll.addEventListener("pointercancel", () => {
  calendarSwipeStart = null;
});

backFromNotes.addEventListener("click", () => {
  showScreen(homeScreen);
});

notesContent.addEventListener("click", (event) => {
  const note = event.target.closest(".note-row");
  if (!note) return;
  if (suppressNoteClick === note) {
    suppressNoteClick = null;
    event.preventDefault();
    return;
  }

  const noteContent = createdNotes.get(note.dataset.noteId) || providedNotesById.get(note.dataset.noteId);
  if (!noteContent) {
    console.error(`Note with ID "${note.dataset.noteId}" was not found.`);
    return;
  }

  noteDetailTitle.textContent = noteContent.title;
  noteDetailText.textContent = noteContent.content;
  noteEditor.value = "";
  notesDetailScreen.classList.remove("is-editing");
  resetEditorHistory();
  showScreen(notesDetailScreen);
});

notesContent.addEventListener("pointerdown", (event) => {
  const note = event.target.closest(".note-row");
  if (!note || !createdNotes.has(note.dataset.noteId)) return;
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;

  window.clearTimeout(notePressTimer);
  notePress = {
    note,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    triggered: false,
  };
  note.setPointerCapture(event.pointerId);
  notePressTimer = window.setTimeout(() => {
    if (notePress && notePress.pointerId === event.pointerId) {
      notePress.triggered = true;
    }
  }, 550);
});

notesContent.addEventListener("pointermove", (event) => {
  if (!notePress || notePress.pointerId !== event.pointerId) return;
  if (Math.hypot(event.clientX - notePress.startX, event.clientY - notePress.startY) <= 12) return;

  window.clearTimeout(notePressTimer);
  notePress = null;
});

notesContent.addEventListener("pointerup", (event) => {
  if (!notePress || notePress.pointerId !== event.pointerId) return;

  window.clearTimeout(notePressTimer);
  const pressedNote = notePress;
  notePress = null;
  if (!pressedNote.triggered) return;

  suppressNoteClick = pressedNote.note;
  showNoteDeleteConfirmation(pressedNote.note);
  window.setTimeout(() => {
    if (suppressNoteClick === pressedNote.note) suppressNoteClick = null;
  }, 0);
});

notesContent.addEventListener("pointercancel", () => {
  window.clearTimeout(notePressTimer);
  notePress = null;
});

notesContent.addEventListener("contextmenu", (event) => {
  const note = event.target.closest(".note-row");
  if (note && createdNotes.has(note.dataset.noteId)) {
    event.preventDefault();
  }
});

cancelNoteDelete.addEventListener("click", closeNoteDeleteConfirmation);
confirmNoteDelete.addEventListener("click", deletePendingNote);
notesDeleteOverlay.addEventListener("click", (event) => {
  if (event.target === notesDeleteOverlay) closeNoteDeleteConfirmation();
});

backFromNoteDetail.addEventListener("click", () => {
  saveDraftAndReturn();
});

noteEditor.addEventListener("input", () => {
  lastUndoValue = previousEditorValue;
  previousEditorValue = noteEditor.value;
  undoNoteEdit.disabled = lastUndoValue === previousEditorValue;

  if (activeDraft) {
    activeDraft.content = noteEditor.value;
  }
});

undoNoteEdit.addEventListener("click", () => {
  noteEditor.value = lastUndoValue;
  previousEditorValue = lastUndoValue;
  lastUndoValue = "";
  undoNoteEdit.disabled = true;

  if (activeDraft) {
    activeDraft.content = noteEditor.value;
  }
  noteEditor.focus();
});

photoGrid.addEventListener("click", (event) => {
  const item = event.target.closest("button[data-photo-index]");
  if (!item) return;
  openPhoto(Number(item.dataset.photoIndex));
});

photoViewerMedia.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  viewerSwipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  photoViewerMedia.setPointerCapture(event.pointerId);
});

photoViewerMedia.addEventListener("pointerup", (event) => {
  finishPhotoSwipe(event);
});

photoViewerMedia.addEventListener("pointercancel", (event) => {
  if (viewerSwipeStart && viewerSwipeStart.pointerId === event.pointerId) {
    viewerSwipeStart = null;
  }
});

backToGallery.addEventListener("click", () => {
  showScreen(photosScreen);
});

enableSwipeBack(photosScreen, homeScreen);
enableSwipeBack(photoViewerScreen, photosScreen);
enableSwipeBack(recorderScreen, homeScreen);
enableSwipeBack(calendarScreen, homeScreen);
enableSwipeBack(instagramScreen, homeScreen);
enableSwipeBack(instagramPostScreen, instagramScreen);
enableSwipeBack(tiktokScreen, homeScreen);
enableSwipeBack(weiboScreen, homeScreen);
enableSwipeBack(xiaohongshuScreen, homeScreen);
enableSwipeBack(xiaohongshuFollowingScreen, xiaohongshuScreen);
enableSwipeBack(weatherScreen, homeScreen);
enableSwipeBack(musicScreen, homeScreen);

document.addEventListener("keydown", (event) => {
  if (!notesDeleteOverlay.classList.contains("is-hidden") && event.key === "Escape") {
    closeNoteDeleteConfirmation();
    return;
  }
  if (!notesDetailScreen.classList.contains("is-hidden") && event.key === "Escape") {
    saveDraftAndReturn();
    return;
  }
  if (!instagramAvatarViewer.classList.contains("is-hidden") && event.key === "Escape") {
    instagramAvatarViewer.classList.add("is-hidden");
    return;
  }
  if (!instagramPostScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(instagramScreen);
    return;
  }
  if (!instagramScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (!tiktokImageViewer.classList.contains("is-hidden") && event.key === "Escape") {
    closeTiktokImageViewer();
    return;
  }
  if (!tiktokScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (!recorderScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (!weiboImageViewer.classList.contains("is-hidden") && event.key === "Escape") {
    closeWeiboImageViewer();
    return;
  }
  if (!weiboScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (!xiaohongshuPhotoCommentModal.classList.contains("is-hidden") && event.key === "Escape") {
    closeXiaohongshuPhotoCommentEditor();
    return;
  }
  if (xiaohongshuNoteDetailScreen.classList.contains("is-fullscreen") && event.key === "Escape") {
    exitXiaohongshuNoteFullscreen();
    return;
  }
  if (!xiaohongshuNoteCommentsDrawer.classList.contains("is-hidden") && event.key === "Escape") {
    closeXiaohongshuNoteCommentsDrawer();
    return;
  }
  if (!xiaohongshuPhotoDetailScreen.classList.contains("is-hidden")) {
    if (event.key === "Escape") {
      closeXiaohongshuPhotoDetail();
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      navigateXiaohongshuPhotoDetail(event.key === "ArrowRight" ? 1 : -1);
      event.preventDefault();
      return;
    }
  }
  if (!xiaohongshuNoteDetailScreen.classList.contains("is-hidden") && event.key === "Escape") {
    closeXiaohongshuNoteDetail();
    return;
  }
  if (!xiaohongshuAvatarViewer.classList.contains("is-hidden") && event.key === "Escape") {
    xiaohongshuAvatarViewer.classList.add("is-hidden");
    return;
  }
  if (!xiaohongshuFollowingScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(xiaohongshuScreen);
    return;
  }
  if (!xiaohongshuScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (!photoViewerScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(photosScreen);
    return;
  }
  if (!weatherScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (!calendarScreen.classList.contains("is-hidden") && event.key === "Escape") {
    showScreen(homeScreen);
    return;
  }
  if (passcodeScreen.classList.contains("is-hidden")) return;
  if (/^\d$/.test(event.key)) {
    submitDigit(event.key);
  } else if (event.key === "Backspace") {
    enteredCode = enteredCode.slice(0, -1);
    updatePasscodeDots();
  } else if (event.key === "Escape") {
    resetPasscode();
    showScreen(lockScreen);
  }
});
