export default function HowItWorks() {
    return (
        <section id="how-it-works" className="p-4">
            <h2 className="mb-6 text-[2rem] leading-10">How it works</h2>
            <iframe
                width="803"
                height="452"
                src="https://www.youtube.com/embed/XYTVyHLXpl4"
                title="Introduction to FlareDrops"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{ border: "none" }}
            ></iframe>
        </section>
    );
}
