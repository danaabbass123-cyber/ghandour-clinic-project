import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard/ServiceCard'
import './Home.css'

function Home(){
    const services = [
        { id: 1, icon: "✓", title: "General dentistry", desc: "Checkups, cleanings and fillings to keep your teeth healthy." },
        { id: 2, icon: "+", title: "Surgery", desc: "Extractions and oral surgery done safely and gently." },
        { id: 3, icon: "☺", title: "Orthodontics", desc: "Braces and aligners for a straight, confident smile." },
        { id: 4, icon: "★", title: "Interceptive treatment", desc: "Early care for children to guide healthy growth." }
    ];

    return(
        <>
            <section className="hero">
                <div>
                    <span className="hero-tag">Dental clinic · Nabatieh and Ghaziyeh, Lebanon</span>
                    <h1>Your smile is in <span className="red-word">caring</span> hands</h1>
                    <p>Dr Bahia Ghandour offers general dentistry, surgery and orthodontics. Pick a day and time that suits you and book your visit online.</p>
                    <div className="hero-buttons">
                        <Link className="red-btn" to="/book">Book your appointment</Link>
                        <a className="outline-btn" href="#services">Our services</a>
                    </div>
                </div>
                <div className="hero-photo">Clinic or doctor photo here</div>
            </section>

            <section id="services" className="services">
                <h2>Our services</h2>
                <p>Complete care for the whole family</p>
                <div className="red-line"></div>
                <div className="services-grid">
                    {services.map((service) => (
                        <ServiceCard key={service.id} {...service}/>
                    ))}
                </div>
            </section>

            <section className="cta">
                <div>
                    <h2>Ready for your visit?</h2>
                    <p>Choose your day and time online. No phone calls needed.</p>
                </div>
                <Link className="red-btn" to="/book">Book your appointment</Link>
            </section>
        </>
    )
}
export default Home;
