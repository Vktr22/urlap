
import React, { useState, createContext } from 'react';
export const urlapContext = createContext("")

export const UrlapProvider = ({children}) => {
    const [todoLista, setTodoLista] = useState([]);
    function listaba(adat){
        console.log(adat);
        setTodoLista([...todoLista, adat]);
    }
    return(
        <UrlapContext.Provider value={{listaba, todoLista}}>
            {children}
        </UrlapContext.Provider>
    );
}