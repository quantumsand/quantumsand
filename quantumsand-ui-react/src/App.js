import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MathJaxContext } from 'better-react-mathjax';

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import NoPage from "./pages/NoPage";
import AVControls from "./pages/AVControls/AVControls";
import Barcode from "./pages/Barcode/Barcode";
import Subtitles from "./pages/Subtitles/Subtitles";
import Adverts from "./pages/Adverts/Adverts";
import EBook from "./pages/EBook/EBook";
import Video from "./pages/Video/Video";
import PresentationSlides from "./pages/PresentationSlides/PresentationSlides";
import Wallpaper from "./pages/Wallpaper/Wallpaper";
import RibbonBar from "./pages/RibbonBar/RibbonBar";
import RibbonBarContext from "./pages/RibbonBar/RibbonBarContext";
import SampleRibbonBar from "./pages/SampleRibbonBar";
import logo from './logo.svg';
import './App.css';
import Market from "./pages/Market/Market";
import Collaborate from "./pages/Collaborate/Collaborate";
import Mail from "./pages/Mail/Mail";
import Services from "./pages/Services/Services";
import Images from "./pages/Images/Images";
import Chirp from "./pages/Chirp/Chirp";
import AudioPlayer from "./pages/Audio/AudioPlayer";
import AV from "./pages/AV/AV";
import NarratorOverlay from "./pages/NarratorOverlay/NarratorOverlay";
import Grains from "./pages/Grains/Grains";
import Loading from "./pages/Loading/Loading";
import VirtualGlobe from "./pages/VirtualGlobe/VirtualGlobe";
import WordCloud from "./pages/WordCloud/WordCloud";
import Charts from "./pages/Charts/Charts";
import Chat from "./pages/Chat/Chat";
import VirtualKeyboard from "./pages/VirtualKeyboard/VirtualKeyboard";
import Pins from "./pages/Pins/Pins";
import Cards from "./pages/Cards/Cards";
import VideogameDialogueSubtitles from "./pages/Videogame/VideogameDialogueSubtitles";
import Notifications from "./pages/Notifications/Notifications";
import NarrativeSync from "./pages/NarrativeSync/NarrativeSync";
import Geospatial from "./pages/Geospatial/Geospatial";
import Prompter from "./pages/Prompter/Prompter";
import Survey from "./pages/Survey/Survey";
import Ratiocination from "./pages/Ratiocination/Ratiocination";
import Peers from "./pages/Peers/Peers"
import AudioDictionary from "./pages/AudioDictionary/AudioDictionary";
import Calendar from "./pages/Calendar/Calendar";
import Engraving from "./pages/Engraving/Engraving";
import Diary from "./pages/Diary/Diary";

const mathsSlides = [
    {
      id: 1,
      content: "Advertise here.",
      image: "/images/qalb-boy-experimental.svg",
      backgroundColor: "#fff"
    },
    {
      id: 2,
      backgroundColor:  "#2a2c37",
      content: "maths",
      mathematics: [{
        id: 1,
        tex: "$$z\\left ( x, y, t \\right )= \\frac{2}{L}\\sum_{m=1}^{\\infty }\\sum_{n=1}^{\\infty }A_{mn}\\sin \\left (\\frac{m \\pi x}{L}\\right ) \\sin \\left (\\frac{n \\pi y}{L}\\right )\\cos \\left (c \\omega t \\right )$$"
      },{
        id: 2,
        tex: "$$\\omega = \\frac{\\pi}{L}\\sqrt{\\left ( mx \\right )^{2} + \\left( ny \\right )^{2}}$$"
      },
      {
        id: 3,
        tex: "$$A_{mn} = \\frac{2}{L}\\int_{0}^{L}\\int_{0}^{L}f\\left ( x, y \\right )\\sin\\frac{m \\pi x}{L}\\sin\\frac{n \\pi y}{L}\\, dx dy$$"
      }
    ]
  },
  {
    id: 3, image: "/images/quantumsand-experimental-hourglass.svg", backgroundColor: "#fff"
  }]

const ebookTheme =
    {
      bg: "deepskyblue",
      fg: "white",
      l: "#0B4085",
      ff: "'Open Sans', sans-serif",
      fs: "200%",
      lh: "1.0",
      ta: "justify",
      m: "20"
    };

const mathjaxConfig = {
                        loader: {
                          paths: {
                            fonts: '/mathjax-fonts',
                        }
                      }};

function App() {
  return (
    <MathJaxContext version={4} src={"/mathjax/tex-chtml.js"}
                    config={mathjaxConfig}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout debug={false} />}>
            <Route index element={<Home />} />
            {/* <Route path="sampleribbon" element={<SampleRibbonBar />} /> */}
            <Route path="ribbon" element={<RibbonBarContext />} />
            <Route path="context" element={<RibbonBarContext />} />
            <Route path="avcontrols" element={<AVControls />} />
            <Route path="barcode" element={<Barcode />} />
            <Route path="subtitles" element={<Subtitles />} />
            <Route path="adverts" element={<Adverts />} />
            <Route path="grains" element={<Grains />} />
            <Route path="ebook" element={<EBook theme={ebookTheme} />} />
            <Route path="slides" element={<PresentationSlides stepper={true} />} />
            <Route path="wallpaper" element={<Wallpaper />} />
            <Route path="market" element={<Market />} />
            <Route path="mail" element={<Mail />} />
            <Route path="services" element={<Services />} />
            <Route path="images" element={<Images />} />
            <Route path="collaborate" element={<Collaborate />} />
            <Route path="audio" element={<AudioPlayer/>} />
            <Route path="dictionary" element={<AudioDictionary/>} />
            <Route path="chirp" element={<Chirp />} />
            <Route path="chat" element={<Chat /> } />
            <Route path="video-narrative" element={<Video />} />
            <Route path="av" element={<AV />} />
            <Route path="slides-secondary" element={<Video url="/video/play-drawing-alpha.webm" />} />
            <Route path="slides-thirdly" element={<PresentationSlides stepper={true} slides={mathsSlides} />} />
            <Route path="narrator" element={<NarratorOverlay />} />
            <Route path="loading" element={<Loading color="black"
                                                    progress={20}
                                                    message="Loading..."
                                                    showDinar={false}
                                                    backgroundSize={120}
                                                    backgroundImageUrl="/images/qalb-boy-experimental.svg" />} />
            <Route path="virtualglobe" element={<VirtualGlobe />} />
            <Route path="virtualkeyboard" element={<VirtualKeyboard />} />
            <Route path="wordcloud" element={<WordCloud />} />
            <Route path="charts" element={<Charts />} />
            <Route path="pins" element={<Pins />} />
            <Route path="cards" element={<Cards />} />
            <Route path="videogame-dialogue-subtitles" element={<VideogameDialogueSubtitles />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="narrativesync" element={<NarrativeSync />} />
            <Route path="geospatial" element={<Geospatial />} />
            <Route path="prompter" element={<Prompter />} />
            <Route path="survey" element={<Survey />} />
            <Route path="ratiocination" element={<Ratiocination />} />
            <Route path="peers" element={<Peers />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="engraving" element={<Engraving />} />
            <Route path="diary" element={<Diary />} />
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MathJaxContext>
  );
}

export default App;
