import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, Flower2, Heart, Instagram, MapPin, Menu, MessageCircle, Phone, Quote, Sparkles, X } from 'lucide-react';
import { institute } from './config';

const services = [
  { number: '01', name: 'Soins du visage', description: 'Des rituels ciblés pour révéler l’éclat naturel de votre peau.', price: 'à partir de 65 €', duration: '45 – 75 min', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85', alt: 'Soin du visage et moment de détente' },
  { number: '02', name: 'Massages & corps', description: 'Une invitation à relâcher les tensions et retrouver l’équilibre.', price: 'à partir de 75 €', duration: '60 – 90 min', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85', alt: 'Espace spa chaleureux et apaisant' },
  { number: '03', name: 'Beauté des mains', description: 'Soin complet, manucure soignée et vernis aux tons délicats.', price: 'à partir de 35 €', duration: '40 – 60 min', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85', alt: 'Manucure et beauté des mains' },
  { number: '04', name: 'Épilation douceur', description: 'Des gestes experts et des formules douces pour votre peau.', price: 'à partir de 12 €', duration: '15 – 45 min', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85', alt: 'Soin esthétique et rituel beauté' },
];
const prices = [
  { category: 'Visage', entries: [['Soin éclat essentiel', '45 min', '65 €'], ['Soin hydratation profonde', '60 min', '85 €'], ['Rituel signature Élya', '75 min', '110 €']] },
  { category: 'Corps & détente', entries: [['Massage relaxant', '60 min', '85 €'], ['Massage aux huiles précieuses', '90 min', '120 €'], ['Gommage corps & enveloppement', '75 min', '105 €']] },
  { category: 'Beauté & finition', entries: [['Manucure soin', '40 min', '35 €'], ['Beauté des pieds', '50 min', '49 €'], ['Épilation — demi-jambes', '25 min', '24 €']] },
];
const testimonials = [
  { quote: 'Un lieu magnifique où l’on se sent tout de suite bien. Mon soin du visage était exceptionnel, ma peau n’a jamais été aussi lumineuse.', name: 'Camille R.', detail: 'Cliente fidèle depuis 2023' },
  { quote: 'Une vraie parenthèse hors du temps. L’équipe est attentionnée, les gestes sont délicats et chaque détail est pensé avec goût.', name: 'Sophie L.', detail: 'Soin signature Élya' },
  { quote: 'Le massage était juste parfait. J’ai quitté l’institut détendue et légère. J’ai déjà repris rendez-vous !', name: 'Inès M.', detail: 'Massage relaxant' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePrice, setActivePrice] = useState(0);
  const [sent, setSent] = useState(false);
  const year = new Date().getFullYear();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Demande de rendez-vous — ${form.get('name')}`);
    const body = encodeURIComponent(`Bonjour Maison Élya,\n\n${form.get('message')}\n\nNom : ${form.get('name')}\nE-mail : ${form.get('email')}\nTéléphone : ${form.get('phone') || 'Non renseigné'}\nPrestation souhaitée : ${form.get('service') || 'À définir'}\n\nMerci !`);
    window.location.href = `mailto:${institute.email}?subject=${subject}&body=${body}`;
    setSent(true);
    event.currentTarget.reset();
  };
  return <>
    <header className="header">
      <a className="brand" href="#accueil" aria-label={`${institute.name}, accueil`} onClick={closeMenu}><span className="brand-mark">É</span><span className="brand-name">Maison <i>Élya</i><small>INSTITUT DE BEAUTÉ</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navigation principale">
        <a href="#univers" onClick={closeMenu}>Notre maison</a><a href="#prestations" onClick={closeMenu}>Prestations</a><a href="#tarifs" onClick={closeMenu}>Tarifs</a><a href="#avis" onClick={closeMenu}>Avis clientes</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Prendre rendez-vous <ArrowUpRight size={15} /></a>
      </nav>
    </header>
    <main>
      <section className="hero" id="accueil">
        <div className="hero-image" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/hero-spa.jpg")` }} role="img" aria-label="Soin du visage dans une cabine de beauté baignée de lumière" />
        <div className="hero-wash" />
        <div className="hero-content">
          <p className="eyebrow"><span /> VOTRE MAISON DE BEAUTÉ À {institute.city.toUpperCase()}</p>
          <h1>La beauté de<br />prendre <em>son temps.</em></h1>
          <p className="hero-copy">Un lieu à part, pensé pour vous. Des soins experts et des gestes attentionnés, dans la douceur d’un instant rien qu’à soi.</p>
          <div className="hero-actions"><a className="button button-dark" href="#contact">Réserver mon instant <ArrowRight size={16} /></a><a className="text-link" href="#univers">Découvrir la maison <ArrowDown size={15} /></a></div>
          <div className="hero-note"><span className="note-ornament">✳</span><span>Un soin après l’autre,<br /><i>vous êtes notre priorité.</i></span></div>
        </div>
        <div className="hero-side-label">BEAUTÉ · BIEN-ÊTRE · VOUS</div>
        <div className="hero-bottom"><span>48°47' N &nbsp; 2°27' E</span><span>FAIRE DE LA PLACE AU BIEN-ÊTRE</span><a href="#univers">DÉFILER <ArrowDown size={13} /></a></div>
      </section>

      <section className="intro section-pad" id="univers">
        <div className="intro-photo reveal"><img src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85" alt="Ambiance douce et naturelle de l'institut" loading="lazy"/><div className="photo-caption">Un espace imaginé pour ralentir <span>✳</span></div></div>
        <div className="intro-copy reveal"><p className="eyebrow"><span /> BIENVENUE CHEZ VOUS</p><h2>La douceur est<br />un <em>art de vivre.</em></h2><p className="body-copy">Chez Maison Élya, nous croyons que prendre soin de soi n’est pas un luxe : c’est un essentiel. Nous avons imaginé un refuge au cœur de la ville, où l’expertise rencontre l’écoute et où chaque rendez-vous est pensé rien que pour vous.</p><p className="body-copy">Des produits choisis avec soin, des mains expertes et surtout, le temps de faire les choses bien.</p><a className="under-link" href="#contact">Rencontrer la maison <ArrowRight size={15}/></a><div className="signature">Avec douceur, <i>Élya</i></div></div>
      </section>

      <section className="values-band"><div><Flower2/><span>Des soins qui vous ressemblent</span></div><i>✳</i><div><Heart/><span>Une beauté sans compromis</span></div><i>✳</i><div><Sparkles/><span>Le temps de prendre soin</span></div></section>

      <section className="services section-pad" id="prestations">
        <div className="section-heading reveal"><div><p className="eyebrow"><span /> NOS RITUELS</p><h2>Des attentions<br /><em>sur mesure.</em></h2></div><div className="heading-aside"><p>Chaque peau, chaque envie est unique. Nos rituels s’adaptent à vous — et non l’inverse.</p><a className="under-link" href="#tarifs">Voir tous les tarifs <ArrowRight size={15}/></a></div></div>
        <div className="service-grid">{services.map((service) => <article className="service-card reveal" key={service.number}><a href="#contact" className="service-image"><img src={service.image} alt={service.alt} loading="lazy"/><span className="service-arrow"><ArrowUpRight size={18}/></span></a><div className="service-meta"><span>{service.number} / RITUEL</span><span><Clock3 size={13}/> {service.duration}</span></div><h3>{service.name}</h3><p>{service.description}</p><div className="service-foot"><span>{service.price}</span><a href="#contact" aria-label={`Réserver ${service.name}`}><ArrowRight size={17}/></a></div></article>)}</div>
        <div className="services-bottom"><span>UNE EXPÉRIENCE, JAMAIS UNE ROUTINE.</span><a className="button button-outline" href="#contact">Trouver mon rituel <ArrowRight size={16}/></a></div>
      </section>

      <section className="quote-section"><div className="quote-image"/><div className="quote-panel reveal"><p className="eyebrow"><span /> NOTRE PHILOSOPHIE</p><Quote className="quote-icon" size={28}/><blockquote>« Prendre soin de soi, c’est aussi apprendre à s’écouter. »</blockquote><p>Nous faisons de chaque rendez-vous une vraie rencontre. On prend le temps de comprendre votre peau, vos envies, votre humeur du jour — puis nous composons le soin qui vous fera du bien.</p><a className="under-link" href="#contact">En savoir plus sur notre approche <ArrowRight size={15}/></a><span className="quote-spark">✳</span></div></section>

      <section className="pricing section-pad" id="tarifs"><div className="pricing-heading reveal"><p className="eyebrow"><span/> TARIFS & RITUELS</p><h2>Le soin juste,<br /><em>au juste prix.</em></h2><p>Le temps passé auprès de vous est précieux. Voici nos rituels, sans surprise — toujours avec une attention offerte.</p></div><div className="price-card reveal"><div className="price-tabs" role="tablist" aria-label="Catégories de tarifs">{prices.map((item, i) => <button role="tab" aria-selected={activePrice === i} className={activePrice === i ? 'price-tab selected' : 'price-tab'} key={item.category} onClick={() => setActivePrice(i)}>{item.category}</button>)}</div><div className="price-list">{prices[activePrice].entries.map(([name, duration, amount]) => <div className="price-row" key={name}><div><strong>{name}</strong><span>{duration}</span></div><b>{amount}</b></div>)}</div><div className="price-note"><Sparkles size={15}/> Votre première visite commence par un diagnostic personnalisé, offert.</div><a className="button button-dark price-cta" href="#contact">Choisir mon soin <ArrowRight size={16}/></a></div><div className="price-footnote">Nos tarifs sont indiqués à titre fictif et modifiables dans <code>src/App.tsx</code>.</div></section>

      <section className="gallery section-pad"><div className="gallery-heading reveal"><div><p className="eyebrow"><span/> L’INSTITUT EN IMAGES</p><h2>Un petit aperçu<br /><em>de chez nous.</em></h2></div><a href={institute.instagram} target="_blank" rel="noreferrer" className="instagram-link"><Instagram size={17}/> Suivre nos instants <ArrowUpRight size={15}/></a></div><div className="gallery-grid"><div className="gallery-item gallery-tall reveal"><img src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=950&q=85" alt="Cabine spa aux matières naturelles" loading="lazy"/><span>01 — LE CALME</span></div><div className="gallery-item reveal"><img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=750&q=85" alt="Soin relaxant dans une atmosphère intimiste" loading="lazy"/><span>02 — LE GESTE</span></div><div className="gallery-item reveal"><img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=750&q=85" alt="Rituel de soin et huiles essentielles" loading="lazy"/><span>03 — L’ATTENTION</span></div></div></section>

      <section className="testimonials section-pad" id="avis"><div className="testimonial-intro reveal"><p className="eyebrow"><span/> ELLES EN PARLENT</p><h2>Leurs mots,<br /><em>notre plus belle fierté.</em></h2><div className="rating"><span>★★★★★</span> 4,9/5 <small>— 120+ avis vérifiés</small></div></div><div className="testimonial-grid">{testimonials.map((item, i) => <article className="testimonial-card reveal" key={item.name}><div className="stars">★★★★★</div><p>“{item.quote}”</p><div className="reviewer"><span className="avatar">{item.name.split(' ').map((part) => part[0]).join('')}</span><div><strong>{item.name}</strong><small>{item.detail}</small></div><span className="review-index">0{i + 1}</span></div></article>)}</div><p className="testimonial-note">Avis présentés à titre d’exemple. Ils seront remplacés par les témoignages de vos clientes.</p></section>

      <section className="booking section-pad" id="contact"><div className="booking-intro reveal"><p className="eyebrow"><span/> VOTRE PROCHAIN INSTANT</p><h2>On garde<br />un moment <em>pour vous ?</em></h2><p>Une question, une envie particulière ou juste besoin d’un conseil ? Écrivez-nous, nous serons ravies de vous répondre.</p><div className="contact-lines"><a href={`tel:${institute.phoneLink}`}><span className="contact-icon"><Phone size={17}/></span><span><small>APPELEZ-NOUS</small>{institute.phone}</span></a><a href={institute.maps} target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin size={17}/></span><span><small>RETROUVEZ-NOUS</small>{institute.address}</span><ArrowUpRight className="contact-arrow" size={15}/></a></div><div className="hours"><div className="hours-title"><Clock3 size={15}/> NOS HORAIRES</div>{institute.hours.map(([day, time]) => <div className="hours-row" key={day}><span>{day}</span><span>{time}</span></div>)}</div><a href={`https://wa.me/${institute.whatsapp}?text=${encodeURIComponent('Bonjour Maison Élya, je souhaite prendre rendez-vous.')}`} className="whatsapp" target="_blank" rel="noreferrer"><MessageCircle size={17}/> Nous écrire sur WhatsApp <ArrowUpRight size={14}/></a></div>
        <form className="contact-form reveal" onSubmit={handleSubmit}><div className="form-top"><h3>Parlons de vous.</h3><span>RÉPONSE SOUS 24H</span></div><label>Votre nom<input name="name" type="text" placeholder="Prénom et nom" autoComplete="name" required minLength={2}/></label><div className="form-two"><label>Votre e-mail<input name="email" type="email" placeholder="vous@exemple.fr" autoComplete="email" required/></label><label>Téléphone <small>(facultatif)</small><input name="phone" type="tel" placeholder="06 00 00 00 00" autoComplete="tel"/></label></div><label>La prestation qui vous tente<select name="service" defaultValue=""><option value="" disabled>Choisissez un rituel</option>{services.map((service) => <option key={service.name}>{service.name}</option>)}<option>Autre / besoin d’un conseil</option></select></label><label>Un petit mot<textarea name="message" rows={3} placeholder="Dites-nous ce qui vous ferait plaisir…" required minLength={8}/></label><button className="button button-dark form-submit" type="submit">Envoyer ma demande <ArrowRight size={16}/></button>{sent && <p className="form-success" role="status"><Check size={16}/> Votre application e-mail va s’ouvrir avec votre demande préremplie. À très vite !</p>}<p className="form-privacy">En envoyant ce formulaire, vous acceptez d’être recontactée au sujet de votre demande.</p></form>
      </section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#accueil"><span className="brand-mark">É</span><span className="brand-name">Maison <i>Élya</i><small>INSTITUT DE BEAUTÉ</small></span></a><p>Une parenthèse de beauté,<br/><i>pensée rien que pour vous.</i></p><a className="back-top" href="#accueil">REMONTER <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {year} Maison Élya · Institut de beauté à {institute.city}</span><div><a href="#prestations">Prestations</a><a href="#tarifs">Tarifs</a><a href="#contact">Contact</a><a href={institute.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12}/></a></div><span><a href="#mentions-legales">Mentions légales</a> · <a href="#confidentialite">Confidentialité</a></span></div><div className="legal-notes"><details id="mentions-legales"><summary>Mentions légales — informations à compléter</summary><p>Maison Élya est un nom et une activité fictifs créés pour cette démonstration. Avant publication, renseignez la dénomination sociale, la forme juridique, l’adresse du siège, le numéro SIRET, le directeur ou la directrice de publication et les coordonnées de l’hébergeur.</p></details><details id="confidentialite"><summary>Confidentialité — informations à compléter</summary><p>Le formulaire de démonstration prépare un e-mail sur l’appareil de la visiteuse et n’enregistre aucune donnée sur ce site. Avant publication, adaptez cette notice au fonctionnement réel de vos outils, à vos durées de conservation et aux droits prévus par la réglementation applicable.</p></details></div></footer>
  </>;
}
export default App;
