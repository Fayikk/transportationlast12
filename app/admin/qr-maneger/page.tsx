'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import QRCode from 'qrcode';
import { QrCode, Trash2, Download, ExternalLink, Link as LinkIcon } from 'lucide-react';

interface QRItem {
  id: string;
  label: string;
  url: string;
  createdAt: string;
  dataUrl?: string;
}

export default function QRManagerPage() {
  const [qrItems, setQrItems] = useState<QRItem[]>([]);
  const [qrLabel, setQrLabel] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [qrGenerating, setQrGenerating] = useState(false);
  const [qrError, setQrError] = useState("");
  const [selectedQR, setSelectedQR] = useState<QRItem | null>(null);
  const [qrSaved, setQrSaved] = useState(false);

  // Load QR Items
  useEffect(() => {
    const stored = localStorage.getItem("admin_qr_items");
    if (stored) {
      setQrItems(JSON.parse(stored));
    }
  }, []);

  const saveQrToStorage = (newItems: QRItem[]) => {
    localStorage.setItem("admin_qr_items", JSON.stringify(newItems));
    setQrItems(newItems);
  };

  const generateQR = async () => {
    if (!qrUrl.trim()) {
      setQrError("Please enter a URL.");
      return;
    }
    if (!qrLabel.trim()) {
      setQrError("Please enter a label.");
      return;
    }
    setQrError("");
    setQrGenerating(true);

    try {
      const dataUrl = await QRCode.toDataURL(qrUrl.trim(), {
        width: 300,
        margin: 2,
        color: { dark: "#1a1a1a", light: "#ffffff" },
      });

      const newItem: QRItem = {
        id: Date.now().toString(),
        label: qrLabel.trim(),
        url: qrUrl.trim(),
        createdAt: new Date().toLocaleString("en-US"),
        dataUrl,
      };

      const updated = [newItem, ...qrItems];
      saveQrToStorage(updated);
      setQrLabel("");
      setQrUrl("");
      setQrSaved(true);
      setTimeout(() => setQrSaved(false), 2000);
    } catch (err) {
      console.error(err);
      setQrError("An error occurred while generating the QR code.");
    } finally {
      setQrGenerating(false);
    }
  };

  const deleteQrItem = (id: string) => {
    const updated = qrItems.filter((i) => i.id !== id);
    saveQrToStorage(updated);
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
    <div className="container mx-auto px-4 py-8 max-w-5xl flex-grow">
      {/* Generator Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 shadow-sm">
        <h2 className="text-lg font-bold text-gray-950 mb-4">Create New QR Code</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Label</label>
            <input
              type="text"
              value={qrLabel}
              onChange={(e) => setQrLabel(e.target.value)}
              placeholder="e.g. Home Page"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">URL</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <LinkIcon className="w-4 h-4" />
              </span>
              <input
                type="url"
                value={qrUrl}
                onChange={(e) => setQrUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && generateQR()}
                placeholder="https://example.com"
                className="w-full border border-gray-250 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50"
              />
            </div>
          </div>
        </div>

        {qrError && (
          <p className="mt-3 text-sm text-red-500 font-medium">{qrError}</p>
        )}

        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={generateQR}
            disabled={qrGenerating}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            {qrGenerating ? "Generating..." : "Create QR Code"}
          </button>
          {qrSaved && (
            <span className="text-sm text-green-600 font-bold flex items-center gap-1 animate-pulse">
              ✓ Saved
            </span>
          )}
        </div>
      </div>

      {/* QR List + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* List */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider">
            Generated QR Codes ({qrItems.length})
          </h2>
          {qrItems.length === 0 ? (
            <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-12 text-center shadow-sm">
              <QrCode className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm font-medium">No QR codes generated yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {qrItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedQR(item)}
                  className={`bg-white rounded-2xl border transition-all cursor-pointer p-4 flex items-center gap-4 shadow-sm hover:border-indigo-300 hover:shadow-md ${
                    selectedQR?.id === item.id
                      ? "border-indigo-500 ring-4 ring-indigo-50"
                      : "border-gray-200"
                  }`}
                >
                  {item.dataUrl && (
                    <div className="relative w-14 h-14 shrink-0 bg-gray-50 border border-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                      <Image
                        src={item.dataUrl}
                        alt="QR"
                        width={56}
                        height={56}
                        className="rounded-lg border border-gray-100"
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{item.label}</p>
                    <p className="text-xs text-gray-550 truncate flex items-center gap-1 mt-0.5">
                      <LinkIcon className="w-3.5 h-3.5 text-gray-400" />
                      <span>{item.url}</span>
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1 font-medium">{item.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => { e.stopPropagation(); downloadQR(item); }}
                      className="p-2 hover:bg-gray-100 rounded-lg text-indigo-600 hover:text-indigo-800 transition-colors flex items-center justify-center cursor-pointer"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); window.open(item.url, "_blank"); }}
                      className="p-2 hover:bg-gray-100 rounded-lg text-blue-500 hover:text-blue-700 transition-colors flex items-center justify-center cursor-pointer"
                      title="Open URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteQrItem(item.id); }}
                      className="p-2 hover:bg-red-50 rounded-lg text-red-500 hover:text-red-700 transition-colors flex items-center justify-center cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <h2 className="text-sm font-bold text-gray-550 mb-4 uppercase tracking-wider">Preview</h2>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm sticky top-24">
            {selectedQR ? (
              <div className="text-center">
                <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl inline-block mb-4">
                  <Image
                    src={selectedQR.dataUrl!}
                    alt={selectedQR.label}
                    width={220}
                    height={220}
                    className="w-full max-w-[200px] mx-auto rounded-lg border border-gray-100"
                    unoptimized
                  />
                </div>
                <p className="text-base font-bold text-gray-900 truncate px-2">{selectedQR.label}</p>
                <p className="text-xs text-gray-550 break-all mt-1 px-2 line-clamp-2">{selectedQR.url}</p>
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={() => downloadQR(selectedQR)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PNG</span>
                  </button>
                  <button
                    onClick={() => window.open(selectedQR.url, "_blank")}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold py-2.5 rounded-xl transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open URL</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl mx-auto mb-4 flex items-center justify-center border border-gray-100 text-gray-300">
                  <QrCode className="w-8 h-8" />
                </div>
                <p className="text-sm text-gray-400 font-medium">Select a QR code to preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}