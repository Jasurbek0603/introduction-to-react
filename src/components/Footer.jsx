function Footer() {
  return (
    <footer className="footer-container" >
      <div className="footer-wrapper ">
        {/* logo  */}
        <a href="#">
          <img className="footer-img" src="./logo.png" alt="logo" />
        </a>
        {/* navbar  */}
        <nav className="footer-navbar" >
          <a className="footer-service" href="#">Xizmatlar</a>
          <a className="footer-service" href="#">Dorilar</a>
          <a className="footer-service" href="#">Asal</a>
          <a className="footer-service" href="#">Kontaktlar</a>
          <a className="footer-service" href="#">Blog</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
