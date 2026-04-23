export const metadata = {
    title: "Test Web",
    description: "Layout awal Next.js",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body>
        <header style={{ padding: "10px", background: "#222", color: "#fff" }}>
            <h1>My Web</h1>
        </header>

        <main style={{ padding: "20px" }}>
            {children}
        </main>

        <footer style={{ padding: "10px", background: "#222", color: "#fff" }}>
            <p>© 2026 My Web</p>
        </footer>
        </body>
        </html>
    );
}