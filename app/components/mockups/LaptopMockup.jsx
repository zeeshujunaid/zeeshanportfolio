import VideoPlayer from "../ui/VideoPlayer";

export default function LaptopMockup({ src, title, color }) {
  return (
    <div className="laptop">
      <div className="laptop-lid">
        <span className="laptop-cam" />
        <div className="laptop-screen">
          <VideoPlayer src={src} title={title} color={color} />
        </div>
      </div>
      <div className="laptop-base"><span /></div>
    </div>
  );
}
