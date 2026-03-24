interface IIFrame {
    src: string;
    title: string;
}

export default function IFrame({ src, title }: IIFrame) {
    return (
        <iframe
            width="803"
            height="452"
            src={src}
            title={title}
            style={{ border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
        ></iframe>
    );
}
