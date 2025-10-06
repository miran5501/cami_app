import React, { useState, useEffect } from "react";
import API_BASE_URL from "../config";

function MekanFotoEkle() {
    const [mekanId, setMekanId] = useState("");
    const [mekanlar, setMekanlar] = useState([]);
    const [fotolar, setFotolar] = useState([
        { url: "", isKapakFoto: false, sira: 1 },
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

    // 🔹 Yeni foto ekle
    const handleAddFoto = () => {
        setFotolar([
            ...fotolar,
            { url: "", isKapakFoto: false, sira: fotolar.length + 1 },
        ]);
    };

    // 🔹 Foto bilgisi güncelle
    const handleFotoChange = (index, field, value) => {
        const newFotolar = [...fotolar];
        newFotolar[index][field] = value;
        setFotolar(newFotolar);
    };

    // 🔹 Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const requestBody = {
            mekanId,
            fotolar: fotolar.map((f) => ({
                url: f.url || null,
                isKapakFoto: f.isKapakFoto,
                sira: f.sira,
            })),
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/mekan-foto/ekle`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setMessage(`✅ Fotoğraflar başarıyla eklendi. ${data.message || ""}`);
            } else {
                setMessage(`❌ Fotoğraflar eklenemedi: ${data.message || "Bilinmeyen hata"}`);
            }
        } catch (error) {
            console.error(error);
            setMessage("⚠️ Sunucuya bağlanılamadı.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Mekan Fotoğraf Ekle</h2>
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

                {/* Foto listesi */}
                {fotolar.map((foto, index) => (
                    <div
                        key={index}
                        style={{
                            border: "1px solid #ccc",
                            padding: "10px",
                            margin: "10px 0",
                        }}
                    >
                        <h4>Fotoğraf {index + 1}</h4>

                        <label>Foto URL: </label>
                        <input
                            type="text"
                            value={foto.url}
                            onChange={(e) =>
                                handleFotoChange(index, "url", e.target.value)
                            }
                            required
                        />
                        <br />

                        <label>Kapak Foto mu?: </label>
                        <input
                            type="checkbox"
                            checked={foto.isKapakFoto}
                            onChange={(e) =>
                                handleFotoChange(index, "isKapakFoto", e.target.checked)
                            }
                        />
                        <br />

                        <label>Sıra: </label>
                        <input
                            type="number"
                            value={foto.sira}
                            onChange={(e) =>
                                handleFotoChange(index, "sira", parseInt(e.target.value))
                            }
                        />
                    </div>
                ))}

                <button type="button" onClick={handleAddFoto}>
                    + Fotoğraf Ekle
                </button>
                <br />
                <br />
                <button type="submit">Kaydet</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default MekanFotoEkle;
