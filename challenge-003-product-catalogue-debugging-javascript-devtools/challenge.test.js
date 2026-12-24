// Original acceptance conditions; AI-assisted Node.js test organisation.
// Unlike console.assert, assert.ok throws on failure, so the test runner
// reports failed tests and exits with a nonzero status.

const test = require("node:test");
const assert = require("node:assert/strict");
const { getAvailableProducts } = require("./challenge.js");

test("keeps a valid free product", () => {
    // Test 1: Free product (assertion written with coaching).
    const test1 = [
        { name: "Sticker", price: 0, stock: 10 }
    ];
    const result1 = getAvailableProducts(test1);
    assert.ok(
        result1.length === 1 && result1[0].price === 0,
        "Test 1 failed"
    );
});

test("excludes a missing price", () => {
    // Test 2: Missing price.
    const test2 = [
        { name: "Headphones", price: null, stock: 5 }
    ];
    const result2 = getAvailableProducts(test2);
    assert.ok(
        result2.length === 0, "Test 2 failed"
    );
});

test("excludes an out-of-stock product", () => {
    // Test 3: Out-of-stock product.
    const test3 = [
        { name: "Cable", price: 15, stock: 0 }
    ];
    const result3 = getAvailableProducts(test3);
    assert.ok(
        result3.length === 0, "Test 3 failed"
    );
});

test("orders prices from cheapest to most expensive", () => {
    // Test 4: Ascending price order.
    const test4 = [
        { name: "Product A", price: 50, stock: 2 },
        { name: "Product B", price: 10, stock: 3 },
        { name: "Product C", price: 30, stock: 1 }
    ];
    const result4 = getAvailableProducts(test4);
    assert.ok(
        result4[0].price === 10 && result4[1].price === 30 && result4[2].price === 50,
        "Test 4 failed"
    );
});

test("handles empty input", () => {
    // Test 5: Empty input.
    const test5 = [];
    const result5 = getAvailableProducts(test5);
    assert.ok(
        result5.length === 0, "Test 5 failed"
    );
});

test("preserves the original array length and price order", () => {
    // Test 6: Original array retains its price order after the call.
    const test6 = [
        { name: "Product A", price: 50, stock: 2 },
        { name: "Product B", price: 10, stock: 3 }
    ];
    const result6 = getAvailableProducts(test6);
    assert.ok(
        test6.length === 2 && test6[0].price === 50 && test6[1].price === 10
    );
});
