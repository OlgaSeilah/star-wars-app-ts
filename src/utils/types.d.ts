import type {FormEvent} from "react";

export interface SWContextValues {
    page: string,
    changePage: (page: string) => void,
}

export interface SWContactFormValues {
    handleSubmit: (e: ?FormEvent<HTMLFormElement>) => void,
    planets: Planet[],
    planet: Planet,
}

export type Planet = {
    id: string,
    name: string,
}