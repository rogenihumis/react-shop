export default function Footer() {
    return (
        <footer className="page-footer #7c4dff #9c27b0 purple">
            <div className="footer-copyright">
                <div className="container">
                    © {new Date().getFullYear()} Copyright Text
                    <a className="grey-text text-lighten-4 right" href=" #!">
                        Repo
                    </a>
                </div>
            </div>
        </footer>
    );
}
