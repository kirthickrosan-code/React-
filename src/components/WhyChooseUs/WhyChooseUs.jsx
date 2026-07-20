import "./WhyChooseUs.css";

function WhyChooseUs() {

    const features = [
        {
            icon: "🎉",
            title: "Expert Event Planning",
            description:
                "We organize every event with creativity, perfection, and professional planning."
        },
        {
            icon: "🎨",
            title: "Creative Decorations",
            description:
                "Beautiful stage decorations, floral arrangements, lighting, and customized themes."
        },
        {
            icon: "🏛️",
            title: "Premium Venues",
            description:
                "Choose from luxury banquet halls, resorts, gardens, and outdoor venues."
        },
        {
            icon: "💰",
            title: "Affordable Packages",
            description:
                "Flexible event packages that fit every budget without compromising quality."
        },
        {
            icon: "🤝",
            title: "Dedicated Support",
            description:
                "Our team is available before, during, and after your event for complete assistance."
        },
        {
            icon: "⭐",
            title: "500+ Happy Clients",
            description:
                "Successfully organized hundreds of weddings, birthdays, corporate events, and celebrations."
        }
    ];

    return (

        <section className="why-section">

            <div className="why-header">

                <h1>Why Choose Rossy Events?</h1>

                <p>
                    We transform your dream celebrations into unforgettable
                    memories through creativity, professionalism, and
                    exceptional event planning.
                </p>

            </div>

            <div className="why-container">

                {features.map((item, index) => (

                    <div className="why-card" key={index}>

                        <div className="why-icon">
                            {item.icon}
                        </div>

                        <h2>{item.title}</h2>

                        <p>{item.description}</p>

                    </div>

                ))}

            </div>

        </section>

    );
}

export default WhyChooseUs;