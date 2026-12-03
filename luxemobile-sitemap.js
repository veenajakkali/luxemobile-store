
const sitemapConfig = {
    global: {
        contentZones: [
            { name: "Home Page", selector: "body" }
        ]
    },

    pageTypes: [
        {
            name: "Home",
            isMatch: () => window.location.pathname === "/luxemobile-store/" ||
                           window.location.pathname === "/",
            interaction: {
                name: "Home Page Viewed"
            }
        },
        {
            name: "Product Listing",
            isMatch: () => window.location.pathname.includes("products"),
            interaction: {
                name: "Product Listing Viewed"
            }
        },
        {
            name: "Product Detail",
            isMatch: () => window.location.pathname.includes("product"),
            interaction: {
                name: "Product Detail Viewed"
            }
        }
    ]
};

console.log("LUXEMOBILE Sitemap configuration created", sitemapConfig);
