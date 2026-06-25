"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import QRCode from "qrcode";

interface QRItem {
  id: string;
  label: string;
  url: string;
  createdAt: string;
  dataUrl?: string;
}

export default function QRManagerPage() {
  const [items, setItems] = useState<QRItem[]>([]);
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [selectedQR, setSelectedQR] = useState<QRItem | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("admin_qr_items");
    if (stored) {
      setItems(JSON.parse(stored));
    }
  }, []);

  const saveToStorage = (newItems: QRItem[]) => {
    localStorage.setItem("admin_qr_items", JSON.stringify(newItems));
    setItems(newItems);
  };

  const generateQR = async () => {
    if (!url.trim()) {
      setError("Lütfen bir URL girin.");
      return;
    }
    if (!label.trim()) {
      setError("Lütfen bir etiket girin.");
      return;
    }
    setError("");
    setGenerating(true);

    try {
      const dataUrl = await QRCode.toDataURL(url.trim(), {
        width: 300,
        margin: 2,
        color: { dark: "#1a1a1a", light: "#ffffff" },
      });

      const newItem: QRItem = {
        id: Date.now().toString(),
        label: label.trim(),
        url: url.trim(),
        createdAt: new Date().toLocaleString("tr-TR"),
        dataUrl,
      };

      const updated = [newItem, ...items];
      saveToStorage(updated);
      setLabel("");
      setUrl("");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("QR kod oluşturulurken bir hata oluştu.");
    } finally {
      setGenerating(false);
    }
  };

  const deleteItem = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    saveToStorage(updated);
    if (selectedQR?.id === id) setSelectedQR(null);
  };

  const downloadQR = (item: QRItem) => {
    if (!item.dataUrl) return;
    const a = document.createElement("a");
    a.href = item.dataUrl;
    a.download = `${item.label.replace(/\s+/g, "_")}_qr.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">QR Kod Yöneticisi</h1>
          <p className="text-gray-500 mt-1 text-sm">URL girin, QR kod oluşturun ve yönetin.</p>
        </div>

        {/* Generator Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm">
          <h2 className="text-base font-medium text-gray-800 mb-4">Yeni QR Kod Oluştur</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Etiket</label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="örn: Ana Sayfa"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && generateQR()}
                placeholder="https://example.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50"
              />
            </div>
          </div>

          {error && (
            <p className="mt-3 text-sm text-red-500">{error}</p>
          )}

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={generateQR}
              disabled={generating}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition disabled:opacity-50"
            >
              {generating ? "Oluşturuluyor..." : "QR Kod Oluştur"}
            </button>
            {saved && (
              <span className="text-sm text-green-600 font-medium">✓ Kaydedildi</span>
            )}
          </div>
        </div>

        {/* QR List + Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-medium text-gray-600 mb-3 uppercase tracking-wide">
              Oluşturulan QR Kodlar ({items.length})
            </h2>
            {items.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-10 text-center">
                <p className="text-gray-400 text-sm">Henüz QR kod oluşturulmadı.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedQR(item)}
                    className={`bg-white rounded-2xl border transition cursor-pointer p-4 flex items-center gap-4 shadow-sm hover:border-indigo-300 ${
                      selectedQR?.id === item.id
                        ? "border-indigo-500 ring-2 ring-indigo-100"
                        : "border-gray-200"
                    }`}
                  >
                    {item.dataUrl && (
                      <Image
                        src={item.dataUrl}
                        alt="QR"
                        width={56}
                        height={56}
                        className="rounded-lg border border-gray-100"
                        unoptimized
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.label}</p>
                      <p className="text-xs text-gray-400 truncate">{item.url}</p>
                      <p className="text-xs text-gray-300 mt-0.5">{item.createdAt}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); downloadQR(item); }}
                        className="text-xs text-indigo-600 hover:underline px-2 py-1"
                      >
                        İndir
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); window.open(item.url, "_blank"); }}
                        className="text-xs text-blue-500 hover:underline px-2 py-1"
                      >
                        Aç
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteItem(item.id); }}
                        className="text-xs text-red-400 hover:text-red-600 px-2 py-1"
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Preview */}
          <div className="lg:col-span-1">
            <h2 className="text-sm font-medium text-gray-600 mb-3 uppercase tracking-wide">Önizleme</h2>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm sticky top-6">
              {selectedQR ? (
                <div className="text-center">
                  <Image
                    src={selectedQR.dataUrl!}
                    alt={selectedQR.label}
                    width={220}
                    height={220}
                    className="w-full max-w-[220px] mx-auto rounded-xl border border-gray-100"
                    unoptimized
                  />
                  <p className="mt-3 text-sm font-semibold text-gray-800">{selectedQR.label}</p>
                  <p className="text-xs text-gray-400 break-all mt-1">{selectedQR.url}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      onClick={() => downloadQR(selectedQR)}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-xl transition"
                    >
                      PNG İndir
                    </button>
                    <button
                      onClick={() => window.open(selectedQR.url, "_blank")}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2 rounded-xl transition"
                    >
                      URL&apos;yi Aç
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-400">Önizlemek için bir QR kod seçin</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}