import React, { useState } from "react";
import BolgeEkle from "./pages/BolgeEkle";
import MekanEkle from "./pages/MekanEkle";
import MekanDetayEkle from "./pages/MekanDetayEkle";
import MekanTarihceBlokEkle from "./pages/MekanTarihceBlokEkle";
import MekanFotoEkle from "./pages/MekanFotoEkle"; // ✅ yeni import

function App() {
    const [activePage, setActivePage] = useState("home");

    const renderPage = () => {
        if (activePage === "home") {
            return <h2>Ana Sayfa</h2>;
        } else if (activePage === "bolgeEkle") {
            return <BolgeEkle />;
        } else if (activePage === "mekanEkle") {
            return <MekanEkle />;
        } else if (activePage === "mekanDetayEkle") {
            return <MekanDetayEkle />;
        } else if (activePage === "mekanTarihceBlokEkle") {
            return <MekanTarihceBlokEkle />;
        } else if (activePage === "mekanFotoEkle") {
            return <MekanFotoEkle />; // ✅ yeni sayfa
        } else {
            return <h2>Sayfa bulunamadı</h2>;
        }
    };

    return (
        <div style={{ display: "flex", height: "100vh" }}>
            {/* Sol menü */}
            <div
                style={{
                    width: "200px",
                    background: "#f4f4f4",
                    padding: "20px",
                    borderRight: "1px solid #ccc",
                }}
            >
                <h3>Menü</h3>
                <button onClick={() => setActivePage("home")}>Ana Sayfa</button>
                <br />
                <button onClick={() => setActivePage("bolgeEkle")}>Bölge Ekle</button>
                <br />
                <button onClick={() => setActivePage("mekanEkle")}>Mekan Ekle</button>
                <br />
                <button onClick={() => setActivePage("mekanDetayEkle")}>
                    Mekan Detay Ekle
                </button>
                <br />
                <button onClick={() => setActivePage("mekanTarihceBlokEkle")}>
                    Mekan Blok Ekle
                </button>
                <br />
                <button onClick={() => setActivePage("mekanFotoEkle")}>
                    Mekan Foto Ekle
                </button> {/* ✅ yeni buton */}
            </div>

            {/* Sağ içerik */}
            <div style={{ flex: 1, padding: "20px" }}>{renderPage()}</div>
        </div>
    );
}

export default App;
