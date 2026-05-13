import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'bookings.json');

// GET - Tüm rezervasyonları getir
export async function GET(request: NextRequest) {
  try {
    const fileContent = await fs.readFile(DATA_FILE, 'utf-8');
    const bookings = JSON.parse(fileContent);
    return NextResponse.json({ success: true, bookings });
  } catch (error) {
    console.error('Error reading bookings:', error);
    return NextResponse.json({ success: false, bookings: [] });
  }
}

// POST - Yeni rezervasyon ekle
export async function POST(request: NextRequest) {
  try {
    const bookingData = await request.json();
    
    // Mevcut rezervasyonları oku
    let bookings = [];
    try {
      const fileContent = await fs.readFile(DATA_FILE, 'utf-8');
      bookings = JSON.parse(fileContent);
    } catch (error) {
      // Dosya yoksa boş array ile başla
      bookings = [];
    }

    // Yeni rezervasyon oluştur
    const newBooking = {
      id: Date.now().toString(),
      ...bookingData,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    // Yeni rezervasyonu ekle
    bookings.push(newBooking);

    // Dosyaya kaydet
    await fs.writeFile(DATA_FILE, JSON.stringify(bookings, null, 2), 'utf-8');

    return NextResponse.json({ 
      success: true, 
      message: 'Booking saved successfully',
      booking: newBooking
    });
  } catch (error) {
    console.error('Error saving booking:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to save booking' 
    }, { status: 500 });
  }
}
