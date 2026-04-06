//
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import FeedbackOutlinedIcon from "@mui/icons-material/FeedbackOutlined";

// sidebar outlined
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import VideoCallOutlinedIcon from "@mui/icons-material/VideoCallOutlined";
import SubscriptionsOutlinedIcon from "@mui/icons-material/SubscriptionsOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import PlaylistPlayOutlinedIcon from "@mui/icons-material/PlaylistPlayOutlined";
import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import SmartDisplayOutlinedIcon from "@mui/icons-material/SmartDisplayOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import MusicNoteOutlinedIcon from "@mui/icons-material/MusicNoteOutlined";
import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import SportsEsportsOutlinedIcon from "@mui/icons-material/SportsEsportsOutlined";
import NewspaperOutlinedIcon from "@mui/icons-material/NewspaperOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";

// sidebar filled
import HomeIcon from "@mui/icons-material/Home";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import HistoryIcon from "@mui/icons-material/History";
import PlaylistPlayIcon from "@mui/icons-material/PlaylistPlay";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import SmartDisplayIcon from "@mui/icons-material/SmartDisplay";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import SchoolIcon from "@mui/icons-material/School";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import MovieIcon from "@mui/icons-material/Movie";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

export const IconMaterial = {
  playList: PlaylistPlayOutlinedIcon,
  watchLater: WatchLaterOutlinedIcon,
  likeIcon: ThumbUpAltOutlinedIcon,
  playButton: SmartDisplayOutlinedIcon,
  fileDownload: FileDownloadOutlinedIcon,
  togaIcon: SchoolOutlinedIcon,
  musicNote: MusicNoteOutlinedIcon,
  filmMovie: MovieOutlinedIcon,
  gameConsole: SportsEsportsOutlinedIcon,
  newsPaper: NewspaperOutlinedIcon,
  trophySport: EmojiEventsOutlinedIcon,
};

export const topSidebarMenu = {
  items: [
    {
      name: "Home",
      href: "/",
      icon: HomeOutlinedIcon,
      iconActive: HomeOutlinedIcon,
    },
    {
      name: "Short",
      href: "/short",
      icon: VideoCallOutlinedIcon,
      iconActive: VideoCallIcon,
    },
  ],
};

export const subscriptionsMenu = {
  label: "Subscriptions",
  labelMore: "Show more",
  labelFewer: "Show fewer",
  showArrow: true,
  items: [
    {
      name: "Girl Channel",
      href: "/girlchannel",
      image: "/images/girlchannel.png",
    },
    {
      name: "Man Channel",
      href: "/manchannel",
      image: "/images/manchannel.png",
    },
    {
      name: "Pirate Channel",
      href: "/piratechannel",
      image: "/images/piratechannel.png",
    },
  ],
};

export const forYou = {
  label: "You",
  labelMore: "Show more",
  labelFewer: "Show fewer",
  showArrow: true,
  items: [
    {
      name: "History",
      href: "/history",
      icon: HistoryOutlinedIcon,
      iconActive: HistoryIcon,
    },
    {
      name: "Playlist",
      href: "/playlist",
      icon: PlaylistPlayOutlinedIcon,
      iconActive: PlaylistPlayIcon,
    },
    {
      name: "Watch Later",
      href: "/watchlater",
      icon: WatchLaterOutlinedIcon,
      iconActive: WatchLaterIcon,
    },
    {
      name: "Liked Videos",
      href: "/likedvideos",
      icon: ThumbUpAltOutlinedIcon,
      iconActive: ThumbUpIcon,
    },
    {
      name: "Your Videos",
      href: "/yourvideos",
      icon: SmartDisplayOutlinedIcon,
      iconActive: SmartDisplayIcon,
    },
    {
      name: "Download",
      href: "/download",
      icon: FileDownloadOutlinedIcon,
      iconActive: FileDownloadIcon,
    },
    {
      name: "Courses",
      href: "/courses",
      icon: SchoolOutlinedIcon,
      iconActive: SchoolIcon,
    },
  ],
};

export const exploreMenu = {
  label: "Explore",
  labelMore: "Show more",
  labelFewer: "Show fewer",
  showArrow: false,
  items: [
    {
      name: "Music",
      href: "/music",
      icon: MusicNoteOutlinedIcon,
      iconActive: MusicNoteIcon,
    },
    {
      name: "Film",
      href: "/film",
      icon: MovieOutlinedIcon,
      iconActive: MovieIcon,
    },
    {
      name: "Game",
      href: "/game",
      icon: SportsEsportsOutlinedIcon,
      iconActive: SportsEsportsIcon,
    },
    {
      name: "News",
      href: "/news",
      icon: NewspaperOutlinedIcon,
      iconActive: NewspaperIcon,
    },
    {
      name: "Sport",
      href: "/sport",
      icon: EmojiEventsOutlinedIcon,
      iconActive: EmojiEventsIcon,
    },
  ],
};

export const moreYoutube = {
  label: "More from Youtube",
  showArrow: false,
  items: [
    { name: "YouTube", image: "/images/youtube.png" },
    { name: "YouTube Studio", image: "/images/youtubestudio.png" },
    { name: "YouTube Music", image: "/images/youtubemusic.png" },
    { name: "YouTube Kids", image: "/images/youtubekids.png" },
  ],
};

export const iconHelp = {
  items: [
    { name: "Settings", icon: SettingsOutlinedIcon },
    { name: "Report history", icon: FlagOutlinedIcon },
    { name: "Help", icon: HelpOutlineOutlinedIcon },
    { name: "Send feedback", icon: FeedbackOutlinedIcon },
  ],
};

export const miniSideBar = {
  items: [
    { name: "Home", href: "/", icon: HomeOutlinedIcon, activeIcon: HomeIcon },
    {
      name: "Short",
      href: "/short",
      icon: VideoCallOutlinedIcon,
      activeIcon: VideoCallIcon,
    },
    {
      name: "Subscriptions",
      href: "/subscriptions",
      icon: SubscriptionsOutlinedIcon,
      activeIcon: SubscriptionsIcon,
    },
    {
      name: "You",
      href: "/foryou",
      icon: AccountCircleOutlinedIcon,
      activeIcon: AccountCircleIcon,
    },
  ],
};

export const sideBarSection = [
  topSidebarMenu,
  subscriptionsMenu,
  forYou,
  exploreMenu,
  moreYoutube,
  iconHelp,
];
