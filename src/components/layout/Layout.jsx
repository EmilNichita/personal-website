import Header from "../header/Header";
import Footer from "../footer/Footer";

// Shared page chrome: header on top, footer at the bottom.
export default function Layout({ theme, setTheme, children }) {
  return (
    <div style={{ width: "100%" }}>
      <Header theme={theme} setTheme={setTheme} />
      {children}
      <Footer theme={theme} />
    </div>
  );
}
