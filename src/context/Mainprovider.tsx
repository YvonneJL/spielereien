import { createContext, useContext, type ReactNode } from "react"

interface IMainContext {

}

export const mainContext = createContext<IMainContext | undefined>(undefined)

export const useMainContext = () => {
    const context = useContext(mainContext);
    if (!context) {
        throw new Error("useMainContext must be used within a MainProvider")
    }
    return context
}

export default function Mainprovider({children}: {children:ReactNode}) {

    const value = {

    }

  return (
    <>
    <mainContext.Provider value={value}>{children}</mainContext.Provider>
    </>
  )
}
