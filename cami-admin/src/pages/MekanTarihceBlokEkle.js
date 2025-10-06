import React, { useState, useEffect } from "react";
import API_BASE_URL from "../config";

function MekanTarihceBlokEkle() {
    const [mekanId, setMekanId] = useState("");
    const [mekanlar, setMekanlar] = useState([]);
    const [bloklar, setBloklar] = useState([
        {
            tr: { paragraf: "" },
            en: { paragraf: "" },
            el: { paragraf: "" },
            resimUrl: "",
            isBaslik: false,
            sira: 1,
        },
    ]);
    const [message, setMessage] = useState("");

    // 🔹 Mekanları çek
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

    // 🔹 Yeni blok ekle
    const handleAddBlock = () => {
        setBloklar([
            ...bloklar,
            {
                tr: { paragraf: "" },
                en: { paragraf: "" },
                el: { paragraf: "" },
                resimUrl: "",
                isBaslik: false,
                sira: bloklar.length + 1,
            },
        ]);
    };

    // 🔹 Blok alanlarını güncelle
    const handleBlockChange = (index, lang, field, value) => {
        const newBloklar = [...bloklar];
        newBloklar[index][lang][field] = value;
        setBloklar(newBloklar);
    };

    // 🔹 Ortak alanları güncelle (resimUrl, başlık, sıra)
    const handleCommonChange = (index, field, value) => {
        const newBloklar = [...bloklar];
        newBloklar[index][field] = value;
        setBloklar(newBloklar);
    };

    // 🔹 Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            for (const blok of bloklar) {
                const requestBody = {
                    mekanId,
                    bloklar: [
                        { dilKodu: "tr", paragraf: blok.tr.paragraf || null, resimUrl: blok.resimUrl || null, isBaslik: blok.isBaslik, sira: blok.sira },
                        { dilKodu: "en", paragraf: blok.en.paragraf || null, resimUrl: blok.resimUrl || null, isBaslik: blok.isBaslik, sira: blok.sira },
                        { dilKodu: "el", paragraf: blok.el.paragraf || null, resimUrl: blok.resimUrl || null, isBaslik: blok.isBaslik, sira: blok.sira },
                    ],
                };

                const response = await fetch(`${API_BASE_URL}/api/mekan-tarihce/toplu-ekle`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(requestBody),
                });

                const data = await response.json();

                if (!(response.ok && data.success)) {
                    throw new Error(data.message || "Blok eklenemedi!");
                }

                // ✅ 3 saniye bekle (isteklerin arka arkaya çakışmaması için)
                await new Promise((resolve) => setTimeout(resolve, 3000));
            }

            setMessage("✅ Tüm bloklar sırayla başarıyla eklendi.");
        } catch (error) {
            console.error(error);
            setMessage(`❌ Hata: ${error.message}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Mekan Tarihçe Blok Ekle</h2>
            <form onSubmit={handleSubmit}>
                {/* Mekan seçimi */}
                <label>Mekan: </label>
                <select
                    value={mekanId}
                    onChange={(e) => setMekanId(e.target.value)}
                    required
                >
                    <option value="">Seçiniz...</option>
                    {Array.isArray(mekanlar) &&
                        mekanlar.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.defaultAd || m.ad || "İsimsiz Mekan"}
                            </option>
                        ))}
                </select>

                <hr />

                {/* Bloklar */}
                {bloklar.map((blok, index) => (
                    <div key={index} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
                        <h4>Blok {index + 1}</h4>

                        <div style={{ display: "flex", gap: "15px" }}>
                            {["tr", "en", "el"].map((lang) => (
                                <div key={lang} style={{ flex: 1 }}>
                                    <h5>{lang.toUpperCase()}</h5>

                                    <label>Paragraf: </label>
                                    <textarea
                                        rows="3"
                                        value={blok[lang].paragraf}
                                        onChange={(e) =>
                                            handleBlockChange(index, lang, "paragraf", e.target.value)
                                        }
                                    />
                                </div>
                            ))}
                        </div>

                        <br />

                        {/* Ortak Alanlar */}
                        <label>Resim URL: </label>
                        <input
                            type="text"
                            value={blok.resimUrl}
                            onChange={(e) => handleCommonChange(index, "resimUrl", e.target.value)}
                        />
                        <br />

                        <label>Başlık mı?: </label>
                        <input
                            type="checkbox"
                            checked={blok.isBaslik}
                            onChange={(e) => handleCommonChange(index, "isBaslik", e.target.checked)}
                        />
                        <br />

                        <label>Sıra: </label>
                        <input
                            type="number"
                            value={blok.sira}
                            onChange={(e) => handleCommonChange(index, "sira", parseInt(e.target.value))}
                        />
                    </div>
                ))}

                <button type="button" onClick={handleAddBlock}>
                    + Yeni Blok Ekle
                </button>
                <br />
                <br />
                <button type="submit">Kaydet</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default MekanTarihceBlokEkle;
