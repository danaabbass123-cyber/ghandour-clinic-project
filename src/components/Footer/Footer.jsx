import './Footer.css'

function Footer(){
    const year = new Date().getFullYear();
    const branches = [
        { id: 1, name: "Nabatieh Branch", city: "Nabatieh, Lebanon", phone: "76 962 030", map: "https://www.google.com/maps/search/?api=1&query=Nabatieh,Lebanon" },
        { id: 2, name: "Ghaziyeh Branch", city: "Ghaziyeh, Lebanon", phone: "76 962 030", map: "https://www.google.com/maps/search/?api=1&query=Ghaziyeh,Lebanon" }
    ];

    return(
        <footer>
            <div className="footer-top">
                <p className="footer-small">GHANDOUR CLINIC</p>
                <h2>We're here for you.</h2>
                <p>Two locations, one commitment to your care.</p>
            </div>

            <div className="footer-main">
                <div className="footer-branches">
                    {branches.map((branch) => (
                        <div key={branch.id} className="footer-branch">
                            <div className="pin-box">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="10" r="3"/>
                                    <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z"/>
                                </svg>
                            </div>
                            <div>
                                <h3>{branch.name}</h3>
                                <p>{branch.city}</p>
                                <a className="footer-phone" href={"tel:+961" + branch.phone.split(" ").join("")}>{branch.phone}</a>
                                <a className="footer-link" href={branch.map} target="_blank">Get directions ↗</a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="footer-bottom">
                    <div>
                        <h3>Ghandour Clinic</h3>
                        <p>Quality care, close to home.</p>
                    </div>
                    <a className="footer-link" href="https://www.instagram.com/ghandour_clinic1" target="_blank">Instagram ↗</a>
                </div>

                <p className="footer-copy">&copy; {year} Ghandour Clinic. All rights reserved.</p>
            </div>
        </footer>
    )
}
export default Footer;
