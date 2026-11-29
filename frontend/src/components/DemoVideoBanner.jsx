import { FaPlayCircle } from "react-icons/fa";

const DEMO_VIDEO_URL = "https://youtu.be/ddz_IX-qbtE";

function DemoVideoBanner() {
  return (
    <aside className="demo-video-banner" aria-label="Demo video">
      <p className="demo-video-hint">
        Having trouble signing in or backend waking up?
      </p>
      <a
        className="demo-video-link"
        href={DEMO_VIDEO_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaPlayCircle className="demo-video-icon" aria-hidden="true" />
        <span>Watch 1-min Demo Video</span>
      </a>
    </aside>
  );
}

export default DemoVideoBanner;
