export function Header() {
    return `
    <header class="header">
        <nav aria-label="Navigation">
            <a href="#home" data-page="home">Home</a>
            <a href="#store" data-page="store">Store</a>
            <a href="#about" data-page="about">About</a>
            <a href="#contact" data-page="contact">Contact</a>
        </nav>
        <div class="user-actions" aria-label="User actions">
            <a href="#cart" data-page="cart">Cart</a>
            <a href="#login" data-page="login">Login</a>
        </div>
    </header>`;
}