import ProductLinkCard from "./product-link-card";

export default function Products() {
    return (
        <ul>
            <ProductLinkCard url="fassets" text1="FAssets" text2="Get your FAssets" img="/images/product1.svg" />
            <ProductLinkCard
            url="flare-data-connector"
                text1="Flare Data Connector"
                text2="Get your FAssets"
                img="/images/product2.svg"
            />
            <ProductLinkCard
            url="flare-time-series-oracle"
                text1="Flare Time Series Oracle"
                text2="Get a Price"
                img="/images/product3.svg"
            />
        </ul>
    );
}
