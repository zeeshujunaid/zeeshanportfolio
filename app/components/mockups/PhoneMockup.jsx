import VideoPlayer from "../ui/VideoPlayer";

export default function PhoneMockup({ src, title, color }) {
  return (
    <div className="phone">
      <span className="phone-btn b1" />
      <span className="phone-btn b2" />
      <div className="phone-screen">
        <span className="phone-island" />
        <VideoPlayer src={src} title={title} color={color} />
      </div>
    </div>
  );
}
