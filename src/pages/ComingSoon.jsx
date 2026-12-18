import { Construction } from "lucide-react";

function ComingSoon({ title }) {

    return (

        <div className="text-center py-5">

            <Construction
                size={55}
                className="text-primary mb-3"
            />

            <h3 className="fw-bold">
                {title}
            </h3>

            <p className="text-muted">
                This module will be developed in the upcoming lectures.
            </p>

        </div>

    );

}

export default ComingSoon;