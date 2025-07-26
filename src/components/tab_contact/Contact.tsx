import ContactForm from "./ContactForm.tsx";
import {ContactContext} from "../../utils/Context.ts";
import type {FormEvent} from "react";

const Contact = () => {

    function handleSubmit(e:FormEvent<HTMLFormElement>) {
        e.preventDefault();
        alert("error: no api is set to the form")
    }

    return (
        <div>
            <ContactContext value={handleSubmit}>
                <ContactForm/>
            </ContactContext>
        </div>
    );
};

export default Contact;