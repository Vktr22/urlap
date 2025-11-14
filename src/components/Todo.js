/*jelenítsd meg a teendőket
a teendőket lehessen törölni
elvégzettre állítani
ha lejárt a határidő, akk változzon a határidő pirosra
*/
import React, {useContext} from 'react';
import {urlapContext} from '../context/UrlapContext';
import TodoItem from './TodoItem';

export default function Todo(){
    const {todoLista} = useContext(urlapContext);
    console.log(todoLista);
    return(
        <div>
            <ul>
                {todoLista.map((elem, index) => (
                <TodoItem key={index} adat={elem} />
            ))}
            </ul>
        </div>
    )
}