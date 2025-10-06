import React, { useState } from "react";
import API_BASE_URL from "../config";

function BolgeEkle() {
    const [ad, setAd] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_BASE_URL}/api/bolge/ekle?ad=${ad}`, {
                method: "POST",
            });

            if (response.ok) {
                const data = await response.json();
                setMessage(`✅ Bölge eklendi: ${data.ad}`);
                setAd("");
            } else {
                setMessage("❌ Bölge eklenemedi!");
            }
        } catch (error) {
            console.error(error);
            setMessage("⚠️ Sunucuya bağlanılamadı.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Bölge Ekle</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Bölge adı giriniz"
                    value={ad}
                    onChange={(e) => setAd(e.target.value)}
                    required
                />
                <button type="submit">Ekle</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default BolgeEkle;
