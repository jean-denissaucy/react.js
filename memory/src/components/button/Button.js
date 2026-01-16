import React from "react";
import './Button.css';

function Button({ emoji, isFlipped, isMatched, onClick }) {
    return (
        <div
            className={`memory-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
            onClick={onClick}
        >
            <div className="card-inner">
                <div className="card-front">?</div>
                <div className="card-back">{emoji}</div>
            </div>
        </div>
    )
}

export default Button;
