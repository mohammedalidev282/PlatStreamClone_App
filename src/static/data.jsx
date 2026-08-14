import { AiFillHome, AiOutlineBulb, AiOutlineFire } from "react-icons/ai";
import { MdOutlineLocalMovies, MdOutlineSubscriptions } from "react-icons/md";
import { SiYoutubegaming, SiYoutubemusic } from "react-icons/si";
import { MdVideoLibrary } from "react-icons/md";
import { VscHistory } from "react-icons/vsc";
import { AiOutlinePlaySquare } from "react-icons/ai";
import { AiOutlineClockCircle } from "react-icons/ai";
import { BiLike } from "react-icons/bi";
import { BsNewspaper } from "react-icons/bs";
import { HiOutlineFire } from "react-icons/hi";
import { IoMusicalNoteOutline } from "react-icons/io5";
import { CiTrophy } from "react-icons/ci";
import { GiDress } from "react-icons/gi";
import { HiSignal } from "react-icons/hi2";
// thus used for a side bar componet
export const sidebarItems={
  Top:[
    {icon:<AiFillHome size={21}/>,name:"Home"},
    {icon:<SiYoutubemusic size={21}/>,name:"Shorts"},
    {icon:<MdOutlineSubscriptions size={21}/>,name:"Susscriptions"}
  ],
  Middle:[
    {icon:<MdVideoLibrary size={21}/>,name:"Library"},
    {icon:<VscHistory size={21}/>,name:"History"},
    {icon:<AiOutlinePlaySquare size={21}/>,name:"Your Videos"},
    {icon:<AiOutlineClockCircle size={21}/>,name:"Watch ater"},
    {icon:<BiLike size={21}/>,name:"Liked videos"},
    
  ],
  Expolore:[
    {icon:<AiOutlineFire size={21}/>,name:"Trending"},
    {icon:<IoMusicalNoteOutline size={21}/>,name:"Music"},
    {icon:<MdOutlineLocalMovies size={21}/>,name:"Movies"},
    {icon:<HiSignal size={21}/>,name:"Live"},
    {icon:<SiYoutubegaming size={21}/>,name:"Games"},
    {icon:<BsNewspaper size={21}/>,name:"News"},
    {icon:<CiTrophy size={21}/>,name:"Sports"},
    {icon:<AiOutlineBulb size={21}/>,name:"Learning"},
    {icon:<GiDress size={21}/>,name:"Fasion and Beauty"},
  ]

}
// thus used for a side bar componet
// thus used for a main list componet
export const CategoryItems=[
    "All",
  "Music",
  "Mixes",
  "Silicon Valley",
  "T-Series",
  "Kollywood",
  "Tollywood",
  "Sitcom",
  "Cricket",
  "Tech",
  "Gaming",
  "React",
  "JavaScript",
  "CSS",
  "Apptitude",
  "Coding",
  "Machine Learning",

]