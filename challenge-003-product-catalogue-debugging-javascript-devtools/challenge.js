// Challenge 003 — Product Catalogue Debugging [JavaScript & DevTools]
// Approved learner implementation, with AI-assisted comments.
// Run in a browser DevTools Console or with: node challenge.js

const products = [
    { name: "Audio Interface", price: 120, stock: 3 },
    { name: "Cable", price: 15, stock: 0 },
    { name: "Sticker Pack", price: 0, stock: 20 },
    { name: "Headphones", price: null, stock: 5 },
    { name: "USB Adapter", price: 25, stock: 4 }
];

function getAvailableProducts(products) {
    // filter() calls the callback for each item and returns a new array.
    // Keep zero prices, exclude null prices and require available stock.
    // != null also excludes undefined; the challenge assumes numbers or null.
    return products
        .filter(product => product.price >= 0 && product.stock > 0 && product.price != null)
        // sort() modifies the filtered array, not the original input.
        // Negative: first parameter before second. Positive: second before first.
        .sort((a, b) => a.price - b.price);
}

// CommonJS export allows Node.js tests to import the function.
// Browser DevTools has no CommonJS module, so the example can run there too.
if (typeof module !== "undefined" && module.exports) {
    module.exports = { getAvailableProducts };

    // Only display the demonstration when running this file directly.
    if (require.main === module) {
        console.table(getAvailableProducts(products));
    }
} else {
    console.table(getAvailableProducts(products));
}
