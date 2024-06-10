import React from 'react';
import { useNavigate } from 'react-router-dom';

function Startpage() {
    let navigate = useNavigate();

    return (
        <div>
            <div>
                <h1>Connect4IfYouCan</h1>
            </div>
            <div>
                <button
                    onClick={() => {
                        navigate("/Room");
                    }}
                >
                    Zur Lobby
                </button>
            </div>
        </div>
    );
}

export default Startpage;
