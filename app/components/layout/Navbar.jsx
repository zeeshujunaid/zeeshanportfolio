export default function Navbar() {
  return (
    <nav className="nav">
      <a href="#top" className="nav-logo">
        Zeeshan Junaid
      </a>
      <a
        href="/ZeeshanJunaidResume.pdf"
        download="Zeeshan-Junaid-Resume.pdf"
        className="nav-resume"
        data-cursor="Download"
      >
        Resume
      </a>
    </nav>
  );
}
