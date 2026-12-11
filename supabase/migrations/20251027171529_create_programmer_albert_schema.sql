/*
  # Programmer Albert Website Database Schema

  ## Overview
  Complete database schema for Programmer Albert's portfolio and admin system.

  ## New Tables
  
  ### 1. users
  - `id` (uuid, primary key)
  - `email` (text, unique)
  - `full_name` (text)
  - `role` (text) - 'admin' or 'staff'
  - `created_at` (timestamptz)
  
  ### 2. services
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `icon` (text) - lucide icon name
  - `icon_3d` (text, nullable) - 3D icon URL
  - `animation_style` (text, nullable)
  - `is_active` (boolean)
  - `order_index` (integer)
  - `created_at` (timestamptz)
  
  ### 3. orders
  - `id` (uuid, primary key)
  - `client_name` (text)
  - `client_email` (text)
  - `client_phone` (text)
  - `service_id` (uuid, foreign key)
  - `description` (text)
  - `status` (text) - 'pending', 'in_progress', 'completed', 'cancelled'
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### 4. portfolio
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `category` (text)
  - `image_url` (text)
  - `model_url` (text, nullable) - 3D model link
  - `video_preview` (text, nullable)
  - `project_link` (text, nullable)
  - `is_featured` (boolean)
  - `created_at` (timestamptz)
  
  ### 5. messages
  - `id` (uuid, primary key)
  - `name` (text)
  - `email` (text)
  - `subject` (text)
  - `message` (text)
  - `is_read` (boolean)
  - `created_at` (timestamptz)
  
  ### 6. site_stats
  - `id` (uuid, primary key)
  - `date` (date)
  - `visitors` (integer)
  - `page_views` (integer)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Admin-only access for most operations
  - Public read access for services and portfolio (active items only)
  - Public insert for messages and orders
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'staff' CHECK (role IN ('admin', 'staff')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage all users"
  ON users FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

CREATE POLICY "Users can read own data"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  icon_3d text,
  animation_style text,
  is_active boolean DEFAULT true,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active services"
  ON services FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can manage services"
  ON services FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_email text NOT NULL,
  client_phone text NOT NULL,
  service_id uuid REFERENCES services(id) ON DELETE CASCADE,
  description text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can delete orders"
  ON orders FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

-- Create portfolio table
CREATE TABLE IF NOT EXISTS portfolio (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  image_url text NOT NULL,
  model_url text,
  video_preview text,
  project_link text,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view portfolio"
  ON portfolio FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage portfolio"
  ON portfolio FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can send messages"
  ON messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view messages"
  ON messages FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can update messages"
  ON messages FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can delete messages"
  ON messages FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

-- Create site_stats table
CREATE TABLE IF NOT EXISTS site_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date UNIQUE NOT NULL DEFAULT CURRENT_DATE,
  visitors integer DEFAULT 0,
  page_views integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE site_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view stats"
  ON site_stats FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage stats"
  ON site_stats FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
    )
  );

-- Insert default services
INSERT INTO services (title, description, icon, order_index) VALUES
  ('Graphics & Website Design', 'Professional UI/UX design, brand identity, and responsive websites that stand out.', 'Palette', 1),
  ('Software Development', 'Custom web and desktop applications built with modern technologies and best practices.', 'Code2', 2),
  ('IT Support & Networking', 'Comprehensive IT solutions including network setup, troubleshooting, and server management.', 'Network', 3),
  ('Digital Marketing', 'SEO optimization, social media management, and targeted advertising campaigns.', 'TrendingUp', 4),
  ('Computer Services', 'Hardware repairs, system diagnostics, optimization, and maintenance services.', 'Laptop', 5)
ON CONFLICT DO NOTHING;