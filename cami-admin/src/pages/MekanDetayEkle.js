import React, { useState, useEffect } from "react";
import API_BASE_URL from "../config";

function MekanDetayEkle() {
    const [mekanId, setMekanId] = useState("");
    const [mekanlar, setMekanlar] = useState([]);
    const [message, setMessage] = useState("");

    // 3 dil için state
    const [detaylar, setDetaylar] = useState({
        tr: { ad: "", kisaAciklama: "", adres: "" },
        en: { ad: "", kisaAciklama: "", adres: "" },
        el: { ad: "", kisaAciklama: "", adres: "" },
    });

    // Mekanları çek
    useEffect(() => {
        fetch(`${API_BASE_URL}/api/mekan/getir-all`)
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setMekanlar(data.data || []);
                } else {
                    setMessage(`⚠️ Mekan listesi alınamadı: ${data.message}`);
                }
            })
            .catch((err) => {
                console.error("Mekan listesi alınamadı:", err);
                setMessage("❌ Sunucuya bağlanılamadı.");
            });
    }, []);

    // Input değişimi
    const handleChange = (lang, field, value) => {
        setDetaylar((prev) => ({
            ...prev,
            [lang]: { ...prev[lang], [field]: value },
        }));
    };

    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const requestBody = {
            mekanId,
            mekanDetayDtoList: [
                { dilKodu: "tr", ...detaylar.tr },
                { dilKodu: "en", ...detaylar.en },
                { dilKodu: "el", ...detaylar.el },
            ],
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/mekan-detay/ekle-toplu`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setMessage(`✅ ${data.message || "Mekan detayları başarıyla eklendi."}`);
            } else {
                setMessage(`❌ ${data.message || "Detay eklenemedi!"}`);
            }
        } catch (error) {
            console.error(error);
            setMessage("⚠️ Sunucuya bağlanılamadı.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Mekan Detay Ekle</h2>
            <form onSubmit={handleSubmit}>
                {/* Mekan seçimi */}
                <label>Mekan: </label>
                <select
                    value={mekanId}
                    onChange={(e) => setMekanId(e.target.value)}
                    required
                >
                    <option value="">Seçiniz...</option>
                    {mekanlar.map((m) => (
                        <option key={m.id} value={m.id}>
                            {m.defaultAd || m.ad || "İsimsiz Mekan"}
                        </option>
                    ))}
                </select>

                <hr />

                {/* 3 dil için form alanları */}
                {["tr", "en", "el"].map((lang) => (
                    <div key={lang} style={{ marginBottom: "20px" }}>
                        <h3>{lang.toUpperCase()} Detayları</h3>
                        <label>Ad: </label>
                        <input
                            type="text"
                            value={detaylar[lang].ad}
                            onChange={(e) => handleChange(lang, "ad", e.target.value)}
                            required
                        />
                        <br />
                        <label>Kısa Açıklama: </label>
                        <input
                            type="text"
                            value={detaylar[lang].kisaAciklama}
                            onChange={(e) => handleChange(lang, "kisaAciklama", e.target.value)}
                            required
                        />
                        <br />
                        <label>Adres: </label>
                        <input
                            type="text"
                            value={detaylar[lang].adres}
                            onChange={(e) => handleChange(lang, "adres", e.target.value)}
                            required
                        />
                    </div>
                ))}

                <button type="submit">Ekle</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default MekanDetayEkle;
