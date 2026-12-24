export default function Footer() {
    return (
        <footer className="page-footer #7c4dff #9c27b0 purple">
            <div className="footer-copyright">
                <div className="container">
                    © {new Date().getFullYear()} Copyright Text
                    <a
                        className="grey-text text-lighten-4 right"
                        href="https://github.com/rogenihumis/react-shop/tree/master"
                        target="_blank">
                        Repo
                    </a>
                </div>
            </div>
        </footer>
    );
}
