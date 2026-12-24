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

console.table(getAvailableProducts(products));

// Test 1: Free product (assertion written with coaching).
const test1 = [
    { name: "Sticker", price: 0, stock: 10 }
];
const result1 = getAvailableProducts(test1);
console.assert(
    result1.length === 1 && result1[0].price === 0,
    "Test 1 failed"
);

// Test 2: Missing price.
const test2 = [
    { name: "Headphones", price: null, stock: 5 }
];
const result2 = getAvailableProducts(test2);
console.assert(
    result2.length === 0, "Test 2 failed"
);

// Test 3: Out-of-stock product.
const test3 = [
    { name: "Cable", price: 15, stock: 0 }
];
const result3 = getAvailableProducts(test3);
console.assert(
    result3.length === 0, "Test 3 failed"
);

// Test 4: Ascending price order.
const test4 = [
    { name: "Product A", price: 50, stock: 2 },
    { name: "Product B", price: 10, stock: 3 },
    { name: "Product C", price: 30, stock: 1 }
];
const result4 = getAvailableProducts(test4);
console.assert(
    result4[0].price === 10 && result4[1].price === 30 && result4[2].price === 50,
    "Test 4 failed"
);

// Test 5: Empty input.
const test5 = [];
const result5 = getAvailableProducts(test5);
console.assert(
    result5.length === 0, "Test 5 failed"
);

// Test 6: Original array retains its price order after the call.
const test6 = [
    { name: "Product A", price: 50, stock: 2 },
    { name: "Product B", price: 10, stock: 3 }
];
const result6 = getAvailableProducts(test6);
console.assert(
    test6.length === 2 && test6[0].price === 50 && test6[1].price === 10
);
