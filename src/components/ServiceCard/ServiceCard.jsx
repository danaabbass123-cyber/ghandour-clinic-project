import './ServiceCard.css'

function ServiceCard({ icon, title, desc }){
    return(
        <div className="service-card">
            <div className="service-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>
    )
}
export default ServiceCard;
