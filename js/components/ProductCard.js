export function ProductCard(product) {
    return `<div class="item-card" data-id="${product.id}" tabindex="0" role="button" aria-label="details of ${product.title}">
    <img src="${product.thumbnail}" alt="${product.title}" class="item-image" loading="lazy" decoding="async">
    <div class="item-info">
        <span>${product.title}</span>
        <b>${product.price}$</b>
        </div>
    </div>`;
}
