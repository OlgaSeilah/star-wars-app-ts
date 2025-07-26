import {createContext} from "react";
import type {SWContactFormValues, SWContextValues} from "./types";
import {navItems} from "./Constants.ts";

export const ProjectContext = createContext<SWContextValues>({
    page: navItems[0],
    changePage: (page: string) => {
        console.log(page);
    }
});
export const ContactContext = createContext<SWContactFormValues>({
    handleSubmit: () => {
        console.log(`Submitting...`);
    },
    planet: {
        id: "0",
        name: ""
    },
    planets: [],
});