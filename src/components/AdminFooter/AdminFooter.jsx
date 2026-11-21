import './AdminFooter.css'

function AdminFooter(){
    const year = new Date().getFullYear();
    return(
        <footer className="admin-footer">
            <p>&copy; {year} Ghandour Clinic · Admin area</p>
        </footer>
    )
}
export default AdminFooter;
