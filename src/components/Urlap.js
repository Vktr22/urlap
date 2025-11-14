
import React, {useState, useContext} from 'react';
import { urlapContext } from '../contexts/UrlapContext';


export default function Urlap(){
    const [urlapAdat, setUrlapAdat] = useState({todo:"", date:"2025-11-14"});
    const {listaba} = useContext(urlapContext);
    function mezovalt(event){
        let kulcs = event.target.id;
        let ertek = event.target.value;
        /*
        const sv={...urlapAdat};
        sv[kulcs]=ertek;
        setUrlapAdat(...sv);    ez a 3 sor helyett lehet egy sorban is:*/
        setUrlapAdat({...urlapAdat, [kulcs]:ertek});
    }
    function kuldes(event){
        event.preventDefault();
        console.log(urlapAdat);
        listaba(urlapAdat);
    }

    return(
        <div style={{margin: "auto", width: "50%"}}>
            <form onSubmit={kuldes}>
                <div className="mb-3">
                    <label htmlFor="todo"className="form-label">Teendő</label>
                    <input
                        type="text"
                        className="form-control"
                        id="todo"
                        aria-describedby="todoHelp"
                        value={urlapAdat.todo}
                        onChange={mezovalt}
                    />
                    <div id="todoHelp" className="form-text">Töltsd ki!</div>
                </div>
                <div className="mb-3 form check">
                    <input
                        type="date"
                        className="form-check-input"
                        id="date"
                        value={urlapAdat.date}
                        onChange={mezovalt}
                    />
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>
                
            </form>
        </div>
    )
}