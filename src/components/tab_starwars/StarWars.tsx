import {starWarsInfo} from "../../utils/Constants.ts";

const StarWars = () => {
    return (
        <div className="text-2xl text-justify">
            {starWarsInfo}
        </div>
    );
};

export default StarWars;