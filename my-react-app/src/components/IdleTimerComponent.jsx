import React from "react";
import { useIdleTimer } from "react-idle-timer";
import { toast } from "react-toastify";

function IdleTimerComponent() {
    const handleOnIdle = () => {
        toast.warning("Ви були неактивні деякий час!");
    };

    useIdleTimer({
        timeout: 1000 * 60, // 1 хвилина
        onIdle: handleOnIdle,
        debounce: 500
    });

    return null;
}

export default IdleTimerComponent;