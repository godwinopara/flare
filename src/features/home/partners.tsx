export default function Partners() {
    return (
        <section className="my-20 container-mx">
            <h2 className="text-[0.75rem] text-primary-gray leading-[0.09rem] tracking-[0.09rem] flex justify-center items-center text-center ">
                BUILDING WITH THE BEST
            </h2>
            <div className="flex items-center pt-14 gap-x-[5rem] gap-y-[2rem]">
                <Image src="/images/elliptic.png" />
                <Image src="/images/layerzero.png" />
                <Image src="/images/hypernative.png" />
                <Image src="/images/google.png" />
                <Image src="/images/ankr.png" />
                <Image src="/images/arkham.png" />
                <Image src="/images/hextrust.png" />
            </div>
        </section>
    );
}

interface IImage {
    src: string;
}

const Image = ({ src }: IImage) => {
    return (
        <div className="max-w-[160px]">
            <img src={src} alt="partners logo" className="block w-auto max-w-full h-auto" />
        </div>
    );
};
