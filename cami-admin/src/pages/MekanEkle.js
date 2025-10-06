import React, { useState, useEffect } from "react";
import API_BASE_URL from "../config";

function MekanEkle() {
    const [tip, setTip] = useState("CAMI");
    const [bolgeId, setBolgeId] = useState("");
    const [bolgeler, setBolgeler] = useState([]);
    const [enlem, setEnlem] = useState("");
    const [boylam, setBoylam] = useState("");
    const [message, setMessage] = useState("");
    const [defaultAd, setDefaultAd] = useState("");

    // Sayfa açıldığında tüm bölgeleri çek
    useEffect(() => {
        fetch(`${API_BASE_URL}/api/bolge/getir-all`)
            .then((res) => res.json())
            .then((data) => setBolgeler(data))
            .catch((err) => console.error("Bölge listesi alınamadı:", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requestBody = {
            defaultAd,   // ✅ eklendi
            tip,
            bolgeId,
            enlem: parseFloat(enlem),
            boylam: parseFloat(boylam),
        };


        try {
            const response = await fetch(`${API_BASE_URL}/api/mekan/ekle`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody),
            });

            if (response.ok) {
                const data = await response.json();
                setMessage(`✅ Mekan eklendi: ${data.id}`);
            } else {
                setMessage("❌ Mekan eklenemedi!");
            }
        } catch (error) {
            console.error(error);
            setMessage("⚠️ Sunucuya bağlanılamadı.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Mekan Ekle</h2>
            <form onSubmit={handleSubmit}>
                {/* Tip seçimi */}
                <label>Tip: </label>
                <select value={tip} onChange={(e) => setTip(e.target.value)}>
                    <option value="CAMI">Cami</option>
                    <option value="MESCIT">Mescit</option>
                </select>
                <br /><br />
                <label>Ad: </label>
                <input
                    type="text"
                    value={defaultAd}
                    onChange={(e) => setDefaultAd(e.target.value)}
                    required
                />
                <br /><br />

                {/* Bölge seçimi */}
                <label>Bölge: </label>
                <select value={bolgeId} onChange={(e) => setBolgeId(e.target.value)} required>
                    <option value="">Seçiniz...</option>
                    {bolgeler.map((b) => (
                        <option key={b.id} value={b.id}>
                            {b.defaultAd}
                        </option>
                    ))}
                </select>
                <br /><br />

                {/* Enlem */}
                <label>Enlem: </label>
                <input
                    type="text"
                    value={enlem}
                    onChange={(e) => setEnlem(e.target.value)}
                    required
                />

                <br /><br />

                {/* Boylam */}
                <label>Boylam: </label>
                <input
                    type="text"
                    value={boylam}
                    onChange={(e) => setBoylam(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Ekle</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default MekanEkle;
