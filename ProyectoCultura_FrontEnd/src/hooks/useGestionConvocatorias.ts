import { useState } from 'react'

export const useGestionConvocatorias = () => {
    const [principalState, setPrincipalState] = useState([]);
    return { principalState, setPrincipalState };
}
