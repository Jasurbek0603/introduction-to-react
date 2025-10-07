function Hero() {
  return (
    <section className="container" >
      <div className="hero" >
        {/* content  */}
        <div>
          <h2 className="hero-title" >
            Tabiiy davolash usullari yordamida kasalliklardan xalos bo’ling.
          </h2>
          <p className="hero-text" >
            Hijoma, manual terapiya, zuluk va turli tabiiy giyohlar eng ko’p
            uchraydigan kasalliklarni yengishda yordam beradi. Sog’ligingizni
            o’z ishining professionallariga ishonib topshiring.
          </p>
          <a className="hero-button" href="#">Qabulga yozilish</a>
        </div>
        <img className="hero-img" src="./hero-img.png" alt="img" />
      </div>
    </section>
  );
}

export default Hero;
