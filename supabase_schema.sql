-- SQL Schema for Vision & Mission table
-- Run this in Supabase SQL Editor

CREATE TABLE vision_mission (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('vision', 'mission')),
  order_num INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT,
  tone TEXT,
  lang TEXT NOT NULL CHECK (lang IN ('id', 'en')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_vision_mission_lang_type ON vision_mission(lang, type);
CREATE INDEX idx_vision_mission_order ON vision_mission(lang, type, order_num);

-- Enable Row Level Security (RLS)
ALTER TABLE vision_mission ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access
CREATE POLICY "Allow public read access" ON vision_mission
  FOR SELECT USING (true);

-- Policy: Allow authenticated users to insert/update/delete
CREATE POLICY "Allow authenticated write access" ON vision_mission
  FOR ALL USING (auth.role() = 'authenticated');

-- Trigger to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_vision_mission_updated_at
  BEFORE UPDATE ON vision_mission
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Sample data for Indonesian (id)
INSERT INTO vision_mission (type, order_num, title, description, icon_name, tone, lang) VALUES
('vision', 1, 'VISI PERUSAHAAN', 'Menjadi perusahaan pertambangan batubara terkemuka di Indonesia Timur yang unggul dalam efisiensi operasional, berstandar keselamatan tinggi, dan selaras dengan kelestarian alam serta kesejahteraan masyarakat Papua.', 'Compass', 'primary', 'id');

INSERT INTO vision_mission (type, order_num, title, description, icon_name, tone, lang) VALUES
('mission', 1, 'Praktik Pertambangan yang Baik', 'Menjalankan praktik pertambangan yang baik (<em>Good Mining Practice</em>) dengan teknologi modern yang ramah lingkungan dan berkelanjutan di seluruh wilayah konsesi.', 'Layers', 'emerald', 'id'),
('mission', 2, 'Budaya K3 Zero Harm', 'Mengutamakan budaya keselamatan dan kesehatan kerja (<em>Zero Harm</em>) di seluruh lini operasi, transportasi, hingga fasilitas pelabuhan muat.', 'ShieldCheck', 'amber', 'id'),
('mission', 3, 'Nilai Tambah & Pasokan Andal', 'Memberikan nilai tambah optimal bagi pemegang saham dan mitra bisnis melalui jaminan kualitas serta ketepatan waktu pasokan energi batubara.', 'TrendingUp', 'amber', 'id'),
('mission', 4, 'Pemberdayaan Masyarakat Sorong', 'Berkontribusi aktif dalam pembangunan ekonomi lokal, peningkatan akses pendidikan, dan kemandirian masyarakat adat di Sorong, Papua Barat Daya.', 'Users', 'emerald', 'id');

-- Sample data for English (en)
INSERT INTO vision_mission (type, order_num, title, description, icon_name, tone, lang) VALUES
('vision', 1, 'OUR VISION', 'To become the leading coal mining company in Eastern Indonesia, excelling in operational efficiency, upholding the highest safety standards, and harmonizing with nature conservation and the prosperity of the Papuan people.', 'Compass', 'primary', 'en');

INSERT INTO vision_mission (type, order_num, title, description, icon_name, tone, lang) VALUES
('mission', 1, 'Good Mining Practices', 'Executing <em>Good Mining Practices</em> utilizing modern, environmentally friendly, and sustainable technologies across all concession areas.', 'Layers', 'emerald', 'en'),
('mission', 2, 'Zero Harm Safety Culture', 'Prioritizing occupational health and safety (<em>Zero Harm</em>) across all operational lines, hauling routes, and jetty loading terminals.', 'ShieldCheck', 'amber', 'en'),
('mission', 3, 'Optimal Value & Reliable Supply', 'Delivering optimal added value for shareholders and business partners through guaranteed coal quality and on-time delivery.', 'TrendingUp', 'amber', 'en'),
('mission', 4, 'Sorong Community Empowerment', 'Actively contributing to local economic development, educational access, and self-reliance of indigenous communities in Sorong, Southwest Papua.', 'Users', 'emerald', 'en');