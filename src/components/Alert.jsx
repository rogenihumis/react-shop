import { CustomContext } from "./Shop";
import { useContext } from "react";

import { useEffect } from "react";

export default function Alert() {
    const { alertClose, alertName } = useContext(CustomContext);

    useEffect(() => {
        const timerId = setTimeout(alertClose, 3000);
        return () => clearTimeout(timerId);
        //eslint-disable-next-line
    }, [alertName]);
    return (
        <div id="toast-container">
            <div className="toast">{alertName} added in basket</div>
        </div>
    );
}
