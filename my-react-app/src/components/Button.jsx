import React from "react";


function Button({ text, Icon, onClick, className = "" }) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition ${className}`}
        >
            {Icon && <Icon />}
            {text}
        </button>
    );
}

export default Button;